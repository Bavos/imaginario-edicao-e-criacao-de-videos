#!/usr/bin/env node
/**
 * Verificação estática leve de segurança do repositório Imaginário.
 * Zero dependências externas (somente built-ins do Node.js).
 *
 * Uso:
 *   node scripts/security-check.mjs
 *   node scripts/security-check.mjs --render-target-only
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(process.cwd());
const RENDER_TARGET_ONLY = process.argv.includes("--render-target-only");
const ALLOW_ID_RE = /^[A-Za-z0-9_-]{1,80}$/;

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function validateRenderTarget() {
  const targetPath = path.join(ROOT, "render-target.json");
  if (!fs.existsSync(targetPath)) {
    fail("render-target.json ausente na raiz do repositório.");
    return;
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(targetPath, "utf8"));
  } catch (err) {
    fail(`render-target.json inválido (JSON malformado): ${err.message}`);
    return;
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    fail("render-target.json deve ser um objeto JSON simples.");
    return;
  }

  const allowedKeys = new Set(["composition_id", "output_name"]);
  for (const k of Object.keys(data)) {
    if (!allowedKeys.has(k)) {
      fail(`Chave inesperada em render-target.json: "${k}"`);
    }
  }

  for (const key of ["composition_id", "output_name"]) {
    const val = data[key];
    if (typeof val !== "string" || !ALLOW_ID_RE.test(val)) {
      fail(
        `render-target.json["${key}"] inválido (${JSON.stringify(val)}). Permitido: ^[A-Za-z0-9_-]{1,80}$`
      );
    }
  }

  if (typeof data.output_name === "string" && ALLOW_ID_RE.test(data.output_name)) {
    const exportDir = path.resolve(ROOT, "exportacao");
    const resolvedOut = path.resolve(exportDir, `${data.output_name}.mp4`);
    if (!resolvedOut.startsWith(exportDir + path.sep)) {
      fail(`Destino de output_name escapa da pasta exportacao/: ${resolvedOut}`);
    }
  }
}

function listTrackedFiles() {
  try {
    const out = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" });
    return out.split("\0").filter(Boolean);
  } catch {
    return [];
  }
}

function scanWorkflows(files) {
  const wfFiles = files.filter((f) => f.startsWith(".github/workflows/") && /\.(ya?ml)$/i.test(f));
  for (const rel of wfFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
    if (!/^permissions:\s*$/m.test(content) || !/contents:\s*read\b/.test(content)) {
      fail(`${rel}: deve declarar explicitamente "permissions: contents: read".`);
    }
    if (/write-all/.test(content)) {
      fail(`${rel}: uso proibido de "permissions: write-all".`);
    }
    if (/^\s*pull_request_target:/m.test(content)) {
      fail(`${rel}: trigger inseguro "pull_request_target" detectado.`);
    }
    if (/\$\{\{\s*(?:github\.event\.|inputs\.)/.test(content)) {
      // Permitido em env:, mas sinaliza se aparecer dentro de bloco run:
      const lines = content.split(/\r?\n/);
      let inRun = false;
      let runIndent = 0;
      lines.forEach((line, idx) => {
        const mRun = /^(\s*)run:\s*/.exec(line);
        if (mRun) {
          inRun = true;
          runIndent = mRun[1].length;
          if (/\$\{\{\s*(?:github\.event\.|inputs\.)/.test(line)) {
            fail(`${rel}:${idx + 1}: interpolação direta de evento/input dentro de run:.`);
          }
          return;
        }
        if (inRun) {
          if (line.trim() === "") return;
          const indent = line.match(/^(\s*)/)[1].length;
          if (indent <= runIndent) {
            inRun = false;
          } else if (/\$\{\{\s*(?:github\.event\.|inputs\.)/.test(line)) {
            fail(`${rel}:${idx + 1}: interpolação direta de evento/input dentro de run:.`);
          }
        }
      });
    }
    // Verifica sintaxe básica de tabs (YAML proíbe tabs de indentação)
    const tabLine = content.split(/\r?\n/).findIndex((l) => /^\t+/.test(l));
    if (tabLine !== -1) {
      fail(`${rel}:${tabLine + 1}: tabulação inválida detectada no YAML.`);
    }
    if (/uses:\s*actions\/checkout@/.test(content) && !/persist-credentials:\s*false/.test(content)) {
      warn(`${rel}: recomenda-se persist-credentials: false em actions/checkout.`);
    }
  }
}

function scanJsonFiles(files) {
  const jsonFiles = files.filter((f) => f.endsWith(".json") && !f.includes("node_modules/"));
  for (const rel of jsonFiles) {
    try {
      JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
    } catch (err) {
      fail(`JSON inválido: ${rel} (${err.message})`);
    }
  }
}

function scanSecretsAndSinks(files) {
  const secretPatterns = [
    ["Google API Key", /AIza[0-9A-Za-z\-_]{20,}/],
    ["OpenAI/SK Key", /\bsk-[0-9A-Za-z\-_]{20,}/],
    ["GitHub Token", /\b(?:ghp|gho|ghu|ghs|ghr)_[0-9A-Za-z]{20,}|\bgithub_pat_[0-9A-Za-z_]{20,}/],
    ["AWS Key", /\bAKIA[0-9A-Z]{16}\b/],
    ["Private Key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ];

  const codeSinkPatterns = [
    ["DOM innerHTML", /\.(?:innerHTML|outerHTML)\s*=/],
    ["React dangerouslySetInnerHTML", /\bdangerouslySetInnerHTML\b/],
    ["eval()", /\beval\s*\(/],
    ["new Function()", /\bnew\s+Function\s*\(/],
    ["Python os.system()", /\bos\.system\s*\(/],
    ["Python shell=True", /\bshell\s*=\s*True\b/],
    ["Python pickle.load(s)", /\bpickle\.loads?\s*\(/],
    ["Python yaml.load()", /\byaml\.load\s*\(/],
  ];

  const skipSecretExt = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".mp3", ".mp4", ".wav", ".pdf", ".woff", ".woff2", ".ttf", ".ico", ".zip"]);
  const codeExt = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".py", ".sh"]);

  for (const rel of files) {
    if (rel === "scripts/security-check.mjs") continue;
    const ext = path.extname(rel).toLowerCase();
    if (skipSecretExt.has(ext) || rel.includes("node_modules/")) continue;

    // Bloqueio de arquivos sensíveis versionados
    const base = path.basename(rel).toLowerCase();
    if (
      (base === ".env" || (base.startsWith(".env.") && base !== ".env.example")) ||
      /\.(pem|key|pfx|p12)$/.test(base) ||
      /service-account.*\.json$/.test(base)
    ) {
      fail(`Arquivo sensível versionado detectado: ${rel}`);
    }

    let text;
    try {
      text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    } catch {
      continue;
    }

    for (const [label, re] of secretPatterns) {
      if (re.test(text)) {
        fail(`Possível segredo (${label}) em ${rel}`);
      }
    }

    // Escaneia sinks perigosos no código do estúdio (ignora plugins/vendor de terceiros)
    if (
      codeExt.has(ext) &&
      !rel.startsWith(".agent/skills/vendor/") &&
      !rel.startsWith(".agents/plugins/")
    ) {
      for (const [label, re] of codeSinkPatterns) {
        if (re.test(text)) {
          fail(`Padrão inseguro (${label}) em ${rel}`);
        }
      }
    }
  }
}

validateRenderTarget();

if (!RENDER_TARGET_ONLY) {
  const files = listTrackedFiles();
  scanWorkflows(files);
  scanJsonFiles(files);
  scanSecretsAndSinks(files);
}

for (const w of warnings) {
  console.warn(`WARN: ${w}`);
}

if (errors.length > 0) {
  for (const e of errors) {
    console.error(`FAIL: ${e}`);
  }
  console.error(`\nSecurity check falhou com ${errors.length} erro(s).`);
  process.exit(1);
}

console.log(
  RENDER_TARGET_ONLY
    ? "OK: render-target.json validado."
    : `OK: verificação estática de segurança concluída (${warnings.length} aviso(s)).`
);
