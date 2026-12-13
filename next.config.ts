import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  // Los CV anteriores tenían otros nombres: los enlaces viejos llevan al CV nuevo equivalente
  async redirects() {
    return [
      { source: '/cv/Andres_Oswaldo_Cobos_CV_Junior_ES.pdf', destination: '/cv/Oswaldo_Cobos_CV_FullStack_ES.pdf', permanent: false },
      { source: '/cv/Andres_Oswaldo_Cobos_CV_Junior_ES.docx', destination: '/cv/Oswaldo_Cobos_CV_FullStack_ES.docx', permanent: false },
      { source: '/cv/Andres_Oswaldo_Cobos_CV_Junior_EN.pdf', destination: '/cv/Oswaldo_Cobos_Resume_FullStack_EN.pdf', permanent: false },
      { source: '/cv/Andres_Oswaldo_Cobos_CV_Junior_EN.docx', destination: '/cv/Oswaldo_Cobos_Resume_FullStack_EN.docx', permanent: false },
      { source: '/cv/Andres_Oswaldo_Cobos_CV_Backend_Java_NET_ES.pdf', destination: '/cv/Oswaldo_Cobos_CV_Backend_ES.pdf', permanent: false },
      { source: '/cv/Andres_Oswaldo_Cobos_CV_Backend_Java_NET_ES.docx', destination: '/cv/Oswaldo_Cobos_CV_Backend_ES.docx', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        // La demo de Descuke corre aislada dentro de un iframe del mismo origen
        source: '/demos/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
};

export default nextConfig;
