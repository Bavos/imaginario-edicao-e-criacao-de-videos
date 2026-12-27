import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

loadCaveat("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] });
loadInter("normal", { weights: ["500", "700", "800"], subsets: ["latin", "latin-ext"] });
