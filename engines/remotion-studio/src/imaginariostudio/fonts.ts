import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

loadSpaceGrotesk("normal", {
  weights: ["600", "700"],
  subsets: ["latin", "latin-ext"],
});

loadInter("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});
