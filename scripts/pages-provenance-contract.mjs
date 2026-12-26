export const DEVICON_COMMIT = "7330accdbc47e2dc0c19789a48533c4a3c50fe58";
export const DEVICON_PREFIX =
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/devicon/";
export const DEVICON_PATHS = [
  "icons/typescript/typescript-original.svg",
  "icons/javascript/javascript-original.svg",
  "icons/rust/rust-original.svg",
  "icons/python/python-original.svg",
  "icons/sqlite/sqlite-original.svg",
  "icons/html5/html5-original.svg",
  "icons/css3/css3-original.svg",
  "icons/react/react-original.svg",
  "icons/vitejs/vitejs-original.svg",
  "icons/cloudflareworkers/cloudflareworkers-original.svg",
  "icons/cloudflare/cloudflare-original.svg",
  "icons/nodejs/nodejs-original.svg",
  "icons/tauri/tauri-original.svg",
  "icons/kotlin/kotlin-original.svg",
  "icons/android/android-original.svg",
  "icons/jetpackcompose/jetpackcompose-original.svg",
];
export const DEVICON_URLS = DEVICON_PATHS.map((path) => `${DEVICON_PREFIX}${path}`);

export const PAGE_ORIGIN = "https://lcv-leo.lcv.dev";
export const PAGE_DOCUMENT_URL = `${PAGE_ORIGIN}/`;
export const PAGE_BRAND_LOGO_PATH = "assets/lcv-ideas-software-logo.svg";
export const BRAND_LOGO_URL = new URL(
  PAGE_BRAND_LOGO_PATH,
  PAGE_DOCUMENT_URL,
).href;
export const README_BRAND_LOGO_URL =
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/lcv-ideas-software-logo.svg";

export const GIF_CATALOG_COMMIT = "278efd0acc149f89992349d4a5bd349b058aaf0e";
export const GIF_URLS = [
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/profile-gifs/fading-line.gif",
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/profile-gifs/awesome-workspace.gif",
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/profile-gifs/curious-tech-geek.gif",
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/profile-gifs/pacman.gif",
  "https://raw.githubusercontent.com/lcv-leo/lcv-leo/main/site/assets/profile-gifs/gradient-line.gif",
];

const SHIELDS_PATHS = [
  "github/followers/lcv-leo?label=Followers&style=flat-square&color=3B82F6",
  "github/stars/lcv-leo?label=Stars&style=flat-square&color=3B82F6",
  "badge/TipTap-000000?style=flat-square&logo=tiptap&logoColor=white",
  "badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white",
  "badge/DOMPurify-7952B3?style=flat-square",
  "badge/Hono-E36002?style=flat-square&logo=hono&logoColor=white",
  "badge/D1-F38020?style=flat-square&logo=cloudflare&logoColor=white",
  "badge/R2-F38020?style=flat-square&logo=cloudflare&logoColor=white",
  "badge/GCP-4285F4?style=flat-square&logo=googlecloud&logoColor=white",
  "badge/Gradle-02303A?style=for-the-badge&logo=gradle&logoColor=white",
  "badge/Material_3-6750A4?style=for-the-badge&logo=materialdesign&logoColor=white",
  "badge/Hilt-2196F3?style=for-the-badge&logo=android&logoColor=white",
  "badge/Room-FF6F00?style=for-the-badge&logo=sqlite&logoColor=white",
  "badge/Retrofit_%2F_OkHttp-3E4348?style=for-the-badge&logo=square&logoColor=white",
  "badge/Google_Play_Store-414141?style=for-the-badge&logo=googleplay&logoColor=white",
  "badge/Swift-F05138?style=for-the-badge&logo=swift&logoColor=white",
  "badge/SwiftUI-0A84FF?style=for-the-badge&logo=swift&logoColor=white",
  "badge/Xcode-147EFB?style=for-the-badge&logo=xcode&logoColor=white",
  "badge/Swift_Package-F05138?style=for-the-badge&logo=swift&logoColor=white",
  "badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white",
  "badge/Firebase-DD2C00?style=for-the-badge&logo=firebase&logoColor=white",
  "badge/Apple_App_Store-0D96F6?style=for-the-badge&logo=appstore&logoColor=white",
  "badge/Model_Context_Protocol-000000?style=for-the-badge&logo=anthropic&logoColor=white",
  "badge/Claude-D97757?style=for-the-badge&logo=anthropic&logoColor=white",
  "badge/Codex-412991?style=for-the-badge&logo=openai&logoColor=white",
  "badge/Vertex_AI_(Gemini)-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white",
  "badge/Kimi-16191E?style=for-the-badge",
  "badge/GLM-2D6CDF?style=for-the-badge",
  "badge/Qwen-615CED?style=for-the-badge",
  "badge/Mercado_Pago_Checkout_Pro-00B1EA?style=for-the-badge&logo=mercadopago&logoColor=white",
  "badge/Google_Play_Billing-414141?style=for-the-badge&logo=googleplay&logoColor=white",
  "badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white",
  "badge/Slack_Integrations-4A154B?style=for-the-badge&logo=slack&logoColor=white",
  "badge/Linear-5E6AD2?style=for-the-badge&logo=linear&logoColor=white",
  "badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white",
  "badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white",
  "badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white",
  "badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white",
  "badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black",
  "badge/CodeQL-2088FF?style=for-the-badge&logo=github&logoColor=white",
  "badge/Zizmor-FF6B6B?style=for-the-badge",
  "badge/OpenSSF_Scorecard-2E7D32?style=for-the-badge&logo=openssf&logoColor=white",
  "badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white",
  "badge/Wrangler-F38020?style=for-the-badge&logo=cloudflare&logoColor=white",
  "badge/Dependabot-025E8C?style=for-the-badge&logo=dependabot&logoColor=white",
  "badge/SHA--pinned_Actions-181717?style=for-the-badge&logo=git&logoColor=white",
  "badge/Status-Live_on_Android%2C_iOS_and_Web-brightgreen?style=flat-square",
  "badge/Status-Live_on_Android_and_iOS-brightgreen?style=flat-square",
  "badge/Status-Live_on_Android%2C_iOS_and_Windows-brightgreen?style=flat-square",
  "badge/Status-Live-brightgreen?style=flat-square",
  "badge/TypeScript_end--to--end-3178C6?style=flat-square&logo=typescript&logoColor=white",
  "badge/React_19_+_Vite_8-20232A?style=flat-square&logo=react&logoColor=61DAFB",
  "badge/Cloudflare_Workers_+_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white",
  "badge/Hono_on_the_edge-E36002?style=flat-square&logo=hono&logoColor=white",
  "badge/D1_+_migrations-F38020?style=flat-square&logo=sqlite&logoColor=white",
  "badge/Vertex_AI_SA_OAuth-4285F4?style=flat-square&logo=googlecloud&logoColor=white",
  "badge/Mercado_Pago_Checkout_Pro-00B1EA?style=flat-square&logo=mercadopago&logoColor=white",
  "badge/HMAC_signed_webhooks-333333?style=flat-square&logo=letsencrypt&logoColor=white",
  "badge/Tauri_desktop-24C8DB?style=flat-square&logo=tauri&logoColor=white",
  "badge/Kotlin_%2B_Compose-7F52FF?style=flat-square&logo=kotlin&logoColor=white",
  "badge/Swift_%2B_SwiftUI-F05138?style=flat-square&logo=swift&logoColor=white",
  "badge/Vitest_TDD-6E9F18?style=flat-square&logo=vitest&logoColor=white",
  "badge/Zod_validation-3E67B1?style=flat-square&logo=zod&logoColor=white",
  "badge/PWA_offline--first-5A0FC8?style=flat-square&logo=pwa&logoColor=white",
  "badge/Gemini_explicit_caching-4285F4?style=flat-square&logo=googlecloud&logoColor=white",
  "badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white",
  "badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white",
  "badge/Slack-4A154B?style=for-the-badge&logo=slack&logoColor=white",
  "badge/www.lcv.dev-3B82F6?style=for-the-badge&logo=googlechrome&logoColor=white",
  "badge/LCV_Ideas_%26_Software-0A66C2?style=for-the-badge&logo=github&logoColor=white",
];

const README_OTHER_IMAGE_URLS = [
  README_BRAND_LOGO_URL,
  "https://readme-typing-svg.herokuapp.com?font=Poppins&weight=600&size=32&duration=3000&pause=1000&color=3B82F6&center=true&vCenter=true&width=820&lines=Hi+I'm+Leonardo+Cardozo+Vargas;Full-Stack+%26+Edge+Developer;TypeScript+%E2%80%A2+React+%E2%80%A2+Cloudflare;Kotlin+%E2%80%A2+Swift+%E2%80%A2+Rust/Tauri;Building+Real+Products+at+LCV+Ideas+%26+Software",
  "https://komarev.com/ghpvc/?username=lcv-leo&label=Profile%20Views&color=3B82F6&style=flat-square",
  "https://www.bestpractices.dev/projects/14239/badge",
  "https://streak-stats.demolab.com/?user=lcv-leo&theme=tokyonight&hide_border=true",
  "https://lcv-leo.lcv.dev/github-contribution-graph.svg",
  "https://lcv-leo.lcv.dev/github-contribution-grid-snake-dark.svg",
  "https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=lcv-leo&theme=tokyonight&name=lcv-leo%20%28LCV%29",
  "https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=lcv-leo&theme=tokyonight",
  "https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=lcv-leo&theme=tokyonight",
  "https://github-profile-summary-cards.vercel.app/api/cards/stats?username=lcv-leo&theme=tokyonight",
  "https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=120&section=footer&text=Thanks%20for%20visiting!&fontSize=35&fontAlignY=70&animation=twinkling",
  "https://komarev.com/ghpvc/?username=lcv-leo&label=Profile%20Views&color=3B82F6&style=for-the-badge",
];

export const README_IMAGE_URLS = [
  ...DEVICON_URLS,
  ...GIF_URLS,
  ...SHIELDS_PATHS.map((path) => `https://img.shields.io/${path}`),
  ...README_OTHER_IMAGE_URLS,
];

export const PAGE_STYLESHEET_URLS = [
  "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:ital,wght@0,400;0,500;0,700;1,400&display=swap",
  "styles.css",
];
export const PAGE_IMAGE_URLS = [
  PAGE_BRAND_LOGO_PATH,
  PAGE_BRAND_LOGO_PATH,
  "/github-contribution-grid-snake-dark.svg",
  ...DEVICON_PATHS.map((path) => `assets/devicon/${path}`),
  "https://streak-stats.demolab.com/?user=lcv-leo&theme=tokyonight&hide_border=true&background=1a1b26&locale=pt_BR",
  "/github-contribution-graph.pt-BR.svg",
  "https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=lcv-leo&theme=tokyonight",
  "https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=lcv-leo&theme=tokyonight",
  "https://github-profile-summary-cards.vercel.app/api/cards/stats?username=lcv-leo&theme=tokyonight",
];

const pageCspImageSources = [...new Set(PAGE_IMAGE_URLS.map((source) => {
  const url = new URL(source, PAGE_DOCUMENT_URL);
  return `${url.origin}${url.pathname}`;
}))].sort((left, right) => left.localeCompare(right, "en"));

export const PAGE_CONTENT_SECURITY_POLICY =
  `default-src 'none'; base-uri 'none'; connect-src https://api.github.com https://fonts.googleapis.com https://fonts.gstatic.com; font-src https://fonts.gstatic.com; form-action 'none'; img-src ${pageCspImageSources.join(" ")}; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`;
