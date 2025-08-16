import { Request, Response, NextFunction } from 'express'

interface RateLimitConfig {
	windowMs: number // Временное окно в миллисекундах
	max: number // Максимальное количество запросов в окне
	message?: string
	statusCode?: number
}

class RateLimiter {
	private requests: Map<string, { count: number; resetTime: number }> =
		new Map()

	createLimiter(config: RateLimitConfig) {
		return (req: Request, res: Response, next: NextFunction) => {
			const key = this.getKey(req)
			const now = Date.now()

			// Получаем или создаем запись для этого ключа
			let record = this.requests.get(key)
			if (!record || now > record.resetTime) {
				record = {
					count: 0,
					resetTime: now + config.windowMs,
				}
			}

			// Увеличиваем счетчик
			record.count++

			// Проверяем лимит
			if (record.count > config.max) {
				return res.status(config.statusCode || 429).json({
					success: false,
					message: config.message || 'Too many requests',
					retryAfter: Math.ceil((record.resetTime - now) / 1000),
				})
			}

			// Обновляем запись
			this.requests.set(key, record)

			// Добавляем заголовки
			res.set({
				'X-RateLimit-Limit': config.max.toString(),
				'X-RateLimit-Remaining': (config.max - record.count).toString(),
				'X-RateLimit-Reset': new Date(record.resetTime).toISOString(),
			})

			next()
		}
	}

	private getKey(req: Request): string {
		// Используем IP адрес или user ID если доступен
		const userKey = req.user?.id || 'anonymous'
		return `${req.ip}-${userKey}-${req.path}`
	}

	// Очистка старых записей
	cleanup() {
		const now = Date.now()
		for (const [key, record] of this.requests.entries()) {
			if (now > record.resetTime) {
				this.requests.delete(key)
			}
		}
	}
}

const rateLimiter = new RateLimiter()

// Запускаем очистку каждые 5 минут
setInterval(() => rateLimiter.cleanup(), 5 * 60 * 1000)

// Предустановленные лимитеры
export const authRateLimiter = rateLimiter.createLimiter({
	windowMs: 15 * 60 * 1000, // 15 минут
	max: 5, // 5 попыток входа
	message: 'Too many login attempts. Try again later.',
	statusCode: 429,
})

export const apiRateLimiter = rateLimiter.createLimiter({
	windowMs: 60 * 1000, // 1 минута
	max: 100, // 100 запросов в минуту
	message: 'Too many API requests. Try again later.',
	statusCode: 429,
})

export const webhookRateLimiter = rateLimiter.createLimiter({
	windowMs: 60 * 1000, // 1 минута
	max: 1000, // 1000 webhook запросов в минуту
	message: 'Too many webhook requests.',
	statusCode: 429,
})
