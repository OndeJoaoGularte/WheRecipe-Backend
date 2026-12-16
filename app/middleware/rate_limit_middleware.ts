import app from '@adonisjs/core/services/app'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

type Bucket = {
  count: number
  resetAt: number
}

export type RateLimitOptions = {
  maxRequests?: number
  windowMs?: number
}

const buckets = new Map<string, Bucket>()

function pruneExpired(now: number) {
  if (buckets.size < 500) return
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) {
      buckets.delete(key)
    }
  }
}

export function resetRateLimitBuckets() {
  buckets.clear()
}

export default class RateLimitMiddleware {
  async handle(ctx: HttpContext, next: NextFn, options: RateLimitOptions = {}) {
    if (app.inTest) {
      return next()
    }

    const maxRequests = options.maxRequests ?? 20
    const windowMs = options.windowMs ?? 60_000
    const now = Date.now()
    pruneExpired(now)

    const ip = ctx.request.ip() || 'unknown'
    const key = `${ctx.request.method()}:${ctx.request.url()}:${ip}`
    const existing = buckets.get(key)

    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs })
      return next()
    }

    if (existing.count >= maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000))
      ctx.response.header('Retry-After', String(retryAfterSeconds))
      return ctx.response.tooManyRequests({
        message: 'Muitas tentativas. Tente novamente em alguns instantes.',
      })
    }

    existing.count += 1
    return next()
  }
}
