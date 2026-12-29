import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored ReactBits components (installed from reactbits.dev registry)
    "src/components/SplitText.tsx",
    "src/components/BlurText.tsx",
    "src/components/ScrollReveal.tsx",
    "src/components/AnimatedContent.tsx",
    "src/components/SpotlightCard.tsx",
    "src/components/Noise.tsx",
    "src/components/FadeContent.tsx",
    "src/components/TiltedCard.tsx",
    "src/components/GlareHover.tsx",
    "src/components/Magnet.tsx",
    "src/components/ShinyText.tsx",
    "src/components/ScrollFloat.tsx",
    "src/components/MaskedHeading.tsx",
  ]),
]);

export default eslintConfig;
