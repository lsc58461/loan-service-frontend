import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: false,
  allowedDevOrigins: ['http://localhost:3000', 'http://192.168.0.72:3000'],
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'], // AVIF, WebP 지원
    deviceSizes: [640, 750, 1080, 1200, 1920], // 필수 크기만 유지
    imageSizes: [16, 32, 48, 64, 96, 128, 256], // 불필요한 384 제거
    qualities: [50, 80, 100],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1년으로 증가
    unoptimized: false, // 최적화 활성화
    // 추가 이미지 최적화
    dangerouslyAllowSVG: false,
    contentDispositionType: 'attachment',
  },
  reactCompiler: true,
  // 실험적 기능 최적화
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self'",
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=*, microphone=(), geolocation=*',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value:
              'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          },
        ],
      },
    ]
  },
}

export default nextConfig
