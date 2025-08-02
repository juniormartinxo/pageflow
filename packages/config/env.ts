import { config } from 'dotenv'
import { resolve } from 'path'

// Carrega as variáveis de ambiente da raiz do projeto
config({ path: resolve(__dirname, '../../../.env') })

export const env = {
    APP_API_PORT: process.env.APP_API_PORT || '3000',
    APP_WEB_PORT: process.env.APP_WEB_PORT || '3001',
    APP_DOC_PORT: process.env.APP_DOC_PORT || '3002',
} as const

export type Env = typeof env 