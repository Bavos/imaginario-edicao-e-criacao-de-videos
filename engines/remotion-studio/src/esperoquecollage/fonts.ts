import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";

loadInter("normal", {
  weights: ["300", "400", "500", "600"],
  subsets: ["latin", "latin-ext"],
});

loadCaveat("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "latin-ext"],
});
