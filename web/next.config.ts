import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// next-intl 플러그인: src/i18n/request.ts 를 찾아 번역 기능을 켜 줍니다.
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // 배포용: 실행에 필요한 파일만 .next/standalone 에 모아서 Docker 이미지를 작게 만듭니다.
  output: "standalone",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
