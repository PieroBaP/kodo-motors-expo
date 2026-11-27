/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // La presentación corre entera en el navegador: se exporta como sitio estático (carpeta out/)
  // y se sube a Cloudflare Pages sin servidor.
  output: 'export',
  poweredByHeader: false,
};

export default nextConfig;
