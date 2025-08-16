import { AppError, ErrorCodes } from '../types/error.types'

export class AppErrorFactory {
	static create(
		message: string,
		statusCode: number = 500,
		code?: ErrorCodes,
		isOperational: boolean = true
	): AppError {
		const error = new Error(message) as AppError
		error.statusCode = statusCode
		error.code = code
		error.isOperational = isOperational
		return error
	}

	// Ошибки аутентификации
	static unauthorized(message: string = 'Unauthorized'): AppError {
		return this.create(message, 401, ErrorCodes.UNAUTHORIZED)
	}

	static invalidToken(message: string = 'Invalid token'): AppError {
		return this.create(message, 401, ErrorCodes.INVALID_TOKEN)
	}

	static tokenExpired(message: string = 'Token expired'): AppError {
		return this.create(message, 401, ErrorCodes.TOKEN_EXPIRED)
	}

	// Ошибки ботов
	static botNotFound(message: string = 'Bot not found'): AppError {
		return this.create(message, 404, ErrorCodes.BOT_NOT_FOUND)
	}

	static botAlreadyExists(message: string = 'Bot already exists'): AppError {
		return this.create(message, 409, ErrorCodes.BOT_ALREADY_EXISTS)
	}

	static invalidBotToken(message: string = 'Invalid bot token'): AppError {
		return this.create(message, 400, ErrorCodes.INVALID_BOT_TOKEN)
	}

	static botNotActive(message: string = 'Bot is not active'): AppError {
		return this.create(message, 400, ErrorCodes.BOT_NOT_ACTIVE)
	}

	// Ошибки шаблонов
	static templateNotFound(message: string = 'Template not found'): AppError {
		return this.create(message, 404, ErrorCodes.TEMPLATE_NOT_FOUND)
	}

	// Ошибки заказов
	static orderNotFound(message: string = 'Order not found'): AppError {
		return this.create(message, 404, ErrorCodes.ORDER_NOT_FOUND)
	}

	// Ошибки продуктов
	static productNotFound(message: string = 'Product not found'): AppError {
		return this.create(message, 404, ErrorCodes.PRODUCT_NOT_FOUND)
	}

	static productInUse(message: string = 'Product is in use'): AppError {
		return this.create(message, 400, ErrorCodes.PRODUCT_IN_USE)
	}

	// Ошибки валидации
	static validationError(message: string = 'Validation failed'): AppError {
		return this.create(message, 400, ErrorCodes.VALIDATION_ERROR)
	}

	// Ошибки webhook
	static webhookError(message: string = 'Webhook error'): AppError {
		return this.create(message, 500, ErrorCodes.WEBHOOK_ERROR)
	}

	// Внутренние ошибки сервера
	static internalError(message: string = 'Internal server error'): AppError {
		return this.create(message, 500, ErrorCodes.INTERNAL_SERVER_ERROR, false)
	}
}

// Функция для обработки ошибок в async/await
export const asyncHandler = (fn: Function) => {
	return (req: any, res: any, next: any) => {
		Promise.resolve(fn(req, res, next)).catch(next)
	}
}
