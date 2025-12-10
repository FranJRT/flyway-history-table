/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración para producción
  output: 'standalone',

  // Variables de entorno públicas (accesibles en cliente)
  env: {
    NEXT_PUBLIC_APP_NAME: 'flyway-history-table',
  },
}

module.exports = nextConfig
