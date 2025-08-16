import { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
	statusCode?: number
	isOperational?: boolean
}

export const errorHandler = (
	error: AppError,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	// Логируем ошибку
	console.error('Error:', {
		message: error.message,
		stack: error.stack,
		url: req.url,
		method: req.method,
		ip: req.ip,
		userAgent: req.get('User-Agent'),
		timestamp: new Date().toISOString(),
	})

	// Определяем статус код
	const statusCode = error.statusCode || 500
	const message = error.message || 'Internal Server Error'

	// В продакшене не показываем стек ошибки
	const response: any = {
		success: false,
		message,
	}

	if (process.env.NODE_ENV !== 'production' && error.stack) {
		response.stack = error.stack
	}

	// Специальная обработка для Prisma ошибок
	if (error.name === 'PrismaClientKnownRequestError') {
		response.message = 'Database operation failed'
		response.statusCode = 400
	}

	// Специальная обработка для JWT ошибок
	if (error.name === 'JsonWebTokenError') {
		response.message = 'Invalid token'
		response.statusCode = 401
	}

	if (error.name === 'TokenExpiredError') {
		response.message = 'Token expired'
		response.statusCode = 401
	}

	res.status(response.statusCode || statusCode).json(response)
}

// Middleware для обработки несуществующих маршрутов
export const notFoundHandler = (req: Request, res: Response) => {
	res.status(404).json({
		success: false,
		message: `Route ${req.originalUrl} not found`,
	})
}

// Middleware для обработки необработанных ошибок
export const unhandledRejectionHandler = (
	reason: any,
	promise: Promise<any>
) => {
	console.error('Unhandled Rejection at:', promise, 'reason:', reason)
}

export const uncaughtExceptionHandler = (error: Error) => {
	console.error('Uncaught Exception:', error)
	process.exit(1)
}
