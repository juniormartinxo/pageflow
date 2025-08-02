import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { config } from 'dotenv'
import { resolve } from 'path'

// Carrega as variáveis de ambiente da raiz do projeto
config({ path: resolve(__dirname, '../../../.env') })

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  await app.listen(process.env.APP_API_PORT ?? 3000)
}
bootstrap()
