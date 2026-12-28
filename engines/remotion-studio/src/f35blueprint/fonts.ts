import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});
