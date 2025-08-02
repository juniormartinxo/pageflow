import type { NextConfig } from "next"
import { config } from "dotenv"
import { resolve } from "path"

// Carrega as variáveis de ambiente da raiz do projeto
config({ path: resolve(__dirname, "../../.env") })

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  env: {
    APP_API_PORT: process.env.APP_API_PORT,
    APP_WEB_PORT: process.env.APP_WEB_PORT,
    APP_DOC_PORT: process.env.APP_DOC_PORT,
  },
}

export default nextConfig
