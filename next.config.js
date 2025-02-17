/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  compiler: {
    styledComponents: true,
  },
  images: {
    domains: ['localhost', 'gen.dimensify.ai'],
  },
  webpack: (config) => {
    config.externals.push({
      'utf-8-validate': 'commonjs utf-8-validate',
      'bufferutil': 'commonjs bufferutil',
    });
    return config;
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: { 
    ignoreDuringBuilds: true,
    ignoreDuringDevs: true
  }
};

module.exports = nextConfig; 