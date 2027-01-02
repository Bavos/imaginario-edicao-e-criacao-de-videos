import React from "react";
import { Composition, Still } from "remotion";
import {
  StarterWhiteboard,
  StarterWhiteboardProps,
} from "./compositions/StarterWhiteboard";
import { ESTILO_PADRAO } from "./theme";
import { SwarmVideo } from "./swarm/SwarmVideo";
import { FPS, H, TOTAL_FRAMES, W } from "./swarm/tokens";
import { IaRoi2027Video } from "./iaroi2027/IaRoi2027Video";
import { Neuroplasticidade2DVideo } from "./neuroplasticidade2d/Neuroplasticidade2DVideo";
import {
  FPS as NEURO_FPS,
  H as NEURO_H,
  TOTAL_FRAMES as NEURO_FRAMES,
  W as NEURO_W,
} from "./neuroplasticidade2d/tokens";
import {
  FPS as ROI_FPS,
  H as ROI_H,
  TOTAL_FRAMES as ROI_FRAMES,
  W as ROI_W,
} from "./iaroi2027/tokens";
import { FestaDaCucaVideo } from "./festadacuca/FestaDaCucaVideo";
import {
  FPS as CUCA_FPS,
  H as CUCA_H,
  TOTAL_FRAMES as CUCA_FRAMES,
  W as CUCA_W,
} from "./festadacuca/tokens";
import { FestaDaCucaThumbnail } from "./projects/festa-da-cuca/Thumbnail";
import { CaixaDePandoraVideo } from "./caixadepandora/CaixaDePandoraVideo";
import {
  FPS as PANDORA_FPS,
  H as PANDORA_H,
  TOTAL_FRAMES as PANDORA_FRAMES,
  W as PANDORA_W,
} from "./caixadepandora/tokens";
import { CaixaDePandoraSumieVideo } from "./caixadepandorasumie/CaixaDePandoraSumieVideo";
import {
  FPS as SUMIE_FPS,
  H as SUMIE_H,
  TOTAL_FRAMES as SUMIE_FRAMES,
  W as SUMIE_W,
} from "./caixadepandorasumie/tokens";
import {
  PREVIS_TREM_DURATION_IN_FRAMES,
  PREVIS_TREM_FPS,
  PREVIS_TREM_HEIGHT,
  PREVIS_TREM_WIDTH,
  PrevisTrem3D,
} from "./previs3d/PrevisTrem3D";
import { AntigravityCelularVideo } from "./antigravitycelular/AntigravityCelularVideo";
import {
  FPS as AGY_CEL_FPS,
  H as AGY_CEL_H,
  TOTAL_FRAMES as AGY_CEL_FRAMES,
  W as AGY_CEL_W,
} from "./antigravitycelular/tokens";
import { AlertaBancosIAVideo } from "./alertabancosia/AlertaBancosIAVideo";
import {
  FPS as BANCOS_FPS,
  H as BANCOS_H,
  TOTAL_FRAMES as BANCOS_FRAMES,
  W as BANCOS_W,
} from "./alertabancosia/tokens";
import { AlertaBancosBrutalistaVideo } from "./alertabancosbrutalista/AlertaBancosBrutalistaVideo";
import {
  FPS as BANCOS_BRUT_FPS,
  H as BANCOS_BRUT_H,
  TOTAL_FRAMES as BANCOS_BRUT_FRAMES,
  W as BANCOS_BRUT_W,
} from "./alertabancosbrutalista/tokens";
import { HerculesHQVideo } from "./herculeshq/HerculesHQVideo";
import {
  FPS as HERC_FPS,
  H as HERC_H,
  TOTAL_FRAMES as HERC_FRAMES,
  W as HERC_W,
} from "./herculeshq/tokens";
import { MapaLightVideo } from "./mapalight/MapaLightVideo";
import {
  FPS as LIGHT_FPS,
  H as LIGHT_H,
  TOTAL_FRAMES as LIGHT_FRAMES,
  W as LIGHT_W,
} from "./mapalight/tokens";
import { IamazingComercial60sVideo } from "./iamazing60s/IamazingComercial60sVideo";
import {
  FPS as IAMAZING60_FPS,
  H as IAMAZING60_H,
  TOTAL_FRAMES as IAMAZING60_FRAMES,
  W as IAMAZING60_W,
} from "./iamazing60s/tokens";
import { F35BlueprintVideo } from "./f35blueprint/Video";
import {
  COMPOSITION_ID as F35_ID,
  FPS as F35_FPS,
  H as F35_H,
  TOTAL_FRAMES as F35_FRAMES,
  W as F35_W,
} from "./f35blueprint/constants";
import { F35IsoVideo } from "./f35iso/Video";
import {
  COMPOSITION_ID as F35_ISO_ID,
  FPS as F35_ISO_FPS,
  H as F35_ISO_H,
  TOTAL_FRAMES as F35_ISO_FRAMES,
  W as F35_ISO_W,
} from "./f35iso/constants";
import { AssistenteYoutubeVideo } from "./assistenteyoutube/Video";
import {
  COMPOSITION_ID as YT_ID,
  FPS as YT_FPS,
  H as YT_H,
  TOTAL_FRAMES as YT_FRAMES,
  W as YT_W,
} from "./assistenteyoutube/constants";
import { AssistenteYoutubeAvatarVideo } from "./assistenteavatar/Video";
import {
  COMPOSITION_ID as YT_AVATAR_ID,
  FPS as YT_AVATAR_FPS,
  H as YT_AVATAR_H,
  TOTAL_FRAMES as YT_AVATAR_FRAMES,
  W as YT_AVATAR_W,
} from "./assistenteavatar/constants";
import { GeminiHackVideo } from "./geminihack/Video";
import {
  COMPOSITION_ID as HACK_ID,
  FPS as HACK_FPS,
  H as HACK_H,
  TOTAL_FRAMES as HACK_FRAMES,
  W as HACK_W,
} from "./geminihack/constants";
import { ImaginarioStudioVideo } from "./imaginariostudio/Video";
import {
  COMPOSITION_ID as IMAG_ID,
  FPS as IMAG_FPS,
  H as IMAG_H,
  TOTAL_FRAMES as IMAG_FRAMES,
  W as IMAG_W,
} from "./imaginariostudio/constants";
import { LightCopacabanaLowPolyVideo } from "./lightlowpoly/Video";
import {
  COMPOSITION_ID as LIGHT3D_ID,
  FPS as LIGHT3D_FPS,
  H as LIGHT3D_H,
  TOTAL_FRAMES as LIGHT3D_FRAMES,
  W as LIGHT3D_W,
} from "./lightlowpoly/constants";
import { EsperoQueCollageVideo } from "./esperoquecollage/Video";
import {
  COMPOSITION_ID as ESPERO_ID,
  FPS as ESPERO_FPS,
  H as ESPERO_H,
  TOTAL_FRAMES as ESPERO_FRAMES,
  W as ESPERO_W,
} from "./esperoquecollage/constants";

const defaultProps: StarterWhiteboardProps = {
  titulo: "Imaginário",
  subtitulo: "Edição e Criação de Vídeos — Remotion Studio + Whisper Sync",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EstudioHorizontal"
        component={StarterWhiteboard}
        durationInFrames={150}
        fps={ESTILO_PADRAO.fps}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
      />
      <Composition
        id="EstudioVertical"
        component={StarterWhiteboard}
        durationInFrames={150}
        fps={ESTILO_PADRAO.fps}
        width={1080}
        height={1920}
        defaultProps={defaultProps}
      />
      <Composition
        id="SwarmAntigravity"
        component={SwarmVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="IaRoi2027"
        component={IaRoi2027Video}
        durationInFrames={ROI_FRAMES}
        fps={ROI_FPS}
        width={ROI_W}
        height={ROI_H}
      />
      <Composition
        id="Neuroplasticidade2D"
        component={Neuroplasticidade2DVideo}
        durationInFrames={NEURO_FRAMES}
        fps={NEURO_FPS}
        width={NEURO_W}
        height={NEURO_H}
      />
      <Composition
        id="FestaDaCuca"
        component={FestaDaCucaVideo}
        durationInFrames={CUCA_FRAMES}
        fps={CUCA_FPS}
        width={CUCA_W}
        height={CUCA_H}
      />
      <Still
        id="FestaDaCuca-Thumbnail-16x9"
        component={FestaDaCucaThumbnail}
        width={1280}
        height={720}
      />
      <Composition
        id="CaixaDePandora"
        component={CaixaDePandoraVideo}
        durationInFrames={PANDORA_FRAMES}
        fps={PANDORA_FPS}
        width={PANDORA_W}
        height={PANDORA_H}
      />
      <Composition
        id="CaixaDePandoraSumie"
        component={CaixaDePandoraSumieVideo}
        durationInFrames={SUMIE_FRAMES}
        fps={SUMIE_FPS}
        width={SUMIE_W}
        height={SUMIE_H}
      />
      <Composition
        id="PrevisTrem3D"
        component={PrevisTrem3D}
        durationInFrames={PREVIS_TREM_DURATION_IN_FRAMES}
        fps={PREVIS_TREM_FPS}
        width={PREVIS_TREM_WIDTH}
        height={PREVIS_TREM_HEIGHT}
      />
      <Composition
        id="AntigravityCelularBrutalista"
        component={AntigravityCelularVideo}
        durationInFrames={AGY_CEL_FRAMES}
        fps={AGY_CEL_FPS}
        width={AGY_CEL_W}
        height={AGY_CEL_H}
      />
      <Composition
        id="AlertaBancosIA"
        component={AlertaBancosIAVideo}
        durationInFrames={BANCOS_FRAMES}
        fps={BANCOS_FPS}
        width={BANCOS_W}
        height={BANCOS_H}
      />
      <Composition
        id="AlertaBancosIABrutalista"
        component={AlertaBancosBrutalistaVideo}
        durationInFrames={BANCOS_BRUT_FRAMES}
        fps={BANCOS_BRUT_FPS}
        width={BANCOS_BRUT_W}
        height={BANCOS_BRUT_H}
      />
      <Composition
        id="Hercules12TrabalhosHQ"
        component={HerculesHQVideo}
        durationInFrames={HERC_FRAMES}
        fps={HERC_FPS}
        width={HERC_W}
        height={HERC_H}
      />
      <Composition
        id="MapaLightQuadroNegro"
        component={MapaLightVideo}
        durationInFrames={LIGHT_FRAMES}
        fps={LIGHT_FPS}
        width={LIGHT_W}
        height={LIGHT_H}
      />
      <Composition
        id="IamazingComercialJovem60s"
        component={IamazingComercial60sVideo}
        durationInFrames={IAMAZING60_FRAMES}
        fps={IAMAZING60_FPS}
        width={IAMAZING60_W}
        height={IAMAZING60_H}
      />
      <Composition
        id={F35_ID}
        component={F35BlueprintVideo}
        durationInFrames={F35_FRAMES}
        fps={F35_FPS}
        width={F35_W}
        height={F35_H}
        defaultProps={{ showSafeGuides: false }}
      />
      <Composition
        id={F35_ISO_ID}
        component={F35IsoVideo}
        durationInFrames={F35_ISO_FRAMES}
        fps={F35_ISO_FPS}
        width={F35_ISO_W}
        height={F35_ISO_H}
      />
      <Composition
        id={YT_ID}
        component={AssistenteYoutubeVideo}
        durationInFrames={YT_FRAMES}
        fps={YT_FPS}
        width={YT_W}
        height={YT_H}
      />
      <Composition
        id={YT_AVATAR_ID}
        component={AssistenteYoutubeAvatarVideo}
        durationInFrames={YT_AVATAR_FRAMES}
        fps={YT_AVATAR_FPS}
        width={YT_AVATAR_W}
        height={YT_AVATAR_H}
      />
      <Composition
        id={HACK_ID}
        component={GeminiHackVideo}
        durationInFrames={HACK_FRAMES}
        fps={HACK_FPS}
        width={HACK_W}
        height={HACK_H}
      />
      <Composition
        id={IMAG_ID}
        component={ImaginarioStudioVideo}
        durationInFrames={IMAG_FRAMES}
        fps={IMAG_FPS}
        width={IMAG_W}
        height={IMAG_H}
      />
      <Composition
        id={LIGHT3D_ID}
        component={LightCopacabanaLowPolyVideo}
        durationInFrames={LIGHT3D_FRAMES}
        fps={LIGHT3D_FPS}
        width={LIGHT3D_W}
        height={LIGHT3D_H}
      />
      <Composition
        id={ESPERO_ID}
        component={EsperoQueCollageVideo}
        durationInFrames={ESPERO_FRAMES}
        fps={ESPERO_FPS}
        width={ESPERO_W}
        height={ESPERO_H}
      />
    </>
  );
};
