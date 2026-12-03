import {
  Chakra_Petch,
  IBM_Plex_Mono,
  Schibsted_Grotesk,
} from "next/font/google";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-chakra",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

// Used only by the ASCII art.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plex-mono",
});

export const fontVariables = [
  chakra.variable,
  schibsted.variable,
  plexMono.variable,
].join(" ");
