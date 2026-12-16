import { existsSync } from 'node:fs'
import { Env } from '@adonisjs/core/env'

const hasEnvFile = existsSync(new URL('../.env', import.meta.url))
const isRender = Boolean(process.env.RENDER || process.env.RENDER_EXTERNAL_URL)

/**
 * Only apply fallback defaults when there is no local `.env` file (e.g. Render
 * or CI/tests). Applying them unconditionally before `Env.create()` would
 * override values declared inside `.env` (like `NODE_ENV=development` and
 * `CORS_ORIGIN=http://localhost:3000`).
 */
if (!hasEnvFile) {
  process.env.NODE_ENV ||= isRender ? 'production' : 'development'
  process.env.HOST ||= isRender ? '0.0.0.0' : '127.0.0.1'
  process.env.PORT ||= '3333'
  process.env.LOG_LEVEL ||= 'info'
  process.env.SESSION_DRIVER ||= 'cookie'
  process.env.DB_CONNECTION ||= process.env.DATABASE_URL ? 'postgres' : 'sqlite'
  process.env.APP_URL ||= process.env.RENDER_EXTERNAL_URL || `http://127.0.0.1:${process.env.PORT}`

  if (process.env.NODE_ENV !== 'production') {
    process.env.APP_KEY ||= 'f8iVXIBCKHAVUQJ2mpa/GgefwE0g4d6VLRXdYe4mlGQ='
  }

  if (process.env.NODE_ENV === 'production') {
    process.env.CORS_ORIGIN ||= 'https://whe-recipe-frontend.vercel.app'
  }
}

export default await Env.create(new URL('../', import.meta.url), {
  NODE_ENV: Env.schema.enum(['development', 'production', 'test'] as const),
  PORT: Env.schema.number(),
  HOST: Env.schema.string({ format: 'host' }),
  LOG_LEVEL: Env.schema.string(),

  APP_KEY: Env.schema.secret(),
  APP_URL: Env.schema.string({ format: 'url', tld: false }),

  SESSION_DRIVER: Env.schema.enum(['cookie', 'memory', 'database'] as const),

  DB_CONNECTION: Env.schema.enum(['sqlite', 'postgres'] as const),
  DATABASE_URL: Env.schema.string.optional(),
  DB_HOST: Env.schema.string.optional({ format: 'host' }),
  DB_PORT: Env.schema.number.optional(),
  DB_USER: Env.schema.string.optional(),
  DB_PASSWORD: Env.schema.string.optional(),
  DB_DATABASE: Env.schema.string.optional(),

  /**
   * Comma-separated browser origins allowed in production.
   * Example: https://whe-recipe-frontend.vercel.app
   */
  CORS_ORIGIN: Env.schema.string.optional(),

  TYPESENSE_HOST: Env.schema.string.optional({ format: 'host' }),
  TYPESENSE_PORT: Env.schema.number.optional(),
  TYPESENSE_PROTOCOL: Env.schema.enum.optional(['http', 'https'] as const),
  TYPESENSE_API_KEY: Env.schema.string.optional(),
})
