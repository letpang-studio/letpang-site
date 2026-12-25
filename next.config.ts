import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/glossary/:path*", destination: "https://waxball.letpang.com/glossary/:path*", permanent: true },
      { source: "/games/wakppop/news/:path*", destination: "https://waxball.letpang.com/news/:path*", permanent: true },
      { source: "/en/games/wakppop/news/:path*", destination: "https://waxball.letpang.com/en/news/:path*", permanent: true },
      { source: "/ja/games/wakppop/news/:path*", destination: "https://waxball.letpang.com/ja/news/:path*", permanent: true },
      // 운영 화면(검색어·통계·요청 관리)은 dash.letpang.com/ops 로 옮겼습니다.
      { source: "/games/gachapop/requests", destination: "https://dash.letpang.com/ops/#gachapop/search", permanent: false },
      { source: "/games/wakppop/requests", destination: "https://dash.letpang.com/ops/#wakppop/requests", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "play-lh.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
