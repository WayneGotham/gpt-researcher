/** @type {import('next').NextConfig} */
const nextConfig = {
  // Three.js and related packages ship ESM — transpile them for App Router
  transpilePackages: [
    'three',
    '@react-three/fiber',
    '@react-three/drei',
    '@react-three/postprocessing',
  ],
};

export default nextConfig;
