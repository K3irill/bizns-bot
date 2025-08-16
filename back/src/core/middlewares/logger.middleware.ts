import { Request, Response, NextFunction } from 'express'

export const loggerMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const start = Date.now()
	const { method, originalUrl, ip } = req

	// Логируем начало запроса
	console.log(`[${new Date().toISOString()}] ${method} ${originalUrl} - ${ip}`)

	// Перехватываем завершение ответа
	res.on('finish', () => {
		const duration = Date.now() - start
		const { statusCode } = res
		const contentLength = res.get('content-length') || 0

		// Цветной вывод в зависимости от статуса
		let statusColor = '\x1b[32m' // Зеленый для 2xx
		if (statusCode >= 400) statusColor = '\x1b[31m' // Красный для 4xx/5xx
		else if (statusCode >= 300) statusColor = '\x1b[33m' // Желтый для 3xx

		console.log(
			`${statusColor}[${new Date().toISOString()}] ${method} ${originalUrl} - ${statusCode} - ${duration}ms - ${contentLength}b\x1b[0m`
		)
	})

	next()
}

// Middleware для логирования ошибок
export const errorLogger = (
	error: Error,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	console.error(`[ERROR] ${new Date().toISOString()}:`, {
		message: error.message,
		stack: error.stack,
		url: req.originalUrl,
		method: req.method,
		ip: req.ip,
		userAgent: req.get('User-Agent'),
	})
	next(error)
}
