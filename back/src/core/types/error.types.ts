export interface AppError extends Error {
	statusCode?: number
	isOperational?: boolean
	code?: string
}

export interface ValidationError {
	field: string
	message: string
	value?: any
}

export interface ApiErrorResponse {
	success: false
	message: string
	errors?: ValidationError[]
	stack?: string
	statusCode?: number
}

export interface RateLimitError {
	success: false
	message: string
	retryAfter: number
}

// Типы ошибок для разных модулей
export enum ErrorCodes {
	// Аутентификация
	INVALID_TOKEN = 'INVALID_TOKEN',
	TOKEN_EXPIRED = 'TOKEN_EXPIRED',
	UNAUTHORIZED = 'UNAUTHORIZED',

	// Боты
	BOT_NOT_FOUND = 'BOT_NOT_FOUND',
	BOT_ALREADY_EXISTS = 'BOT_ALREADY_EXISTS',
	INVALID_BOT_TOKEN = 'INVALID_BOT_TOKEN',
	BOT_NOT_ACTIVE = 'BOT_NOT_ACTIVE',

	// Шаблоны
	TEMPLATE_NOT_FOUND = 'TEMPLATE_NOT_FOUND',
	TEMPLATE_ALREADY_ACTIVATED = 'TEMPLATE_ALREADY_ACTIVATED',

	// Заказы
	ORDER_NOT_FOUND = 'ORDER_NOT_FOUND',
	ORDER_ALREADY_PROCESSED = 'ORDER_ALREADY_PROCESSED',

	// Продукты
	PRODUCT_NOT_FOUND = 'PRODUCT_NOT_FOUND',
	PRODUCT_IN_USE = 'PRODUCT_IN_USE',

	// Сообщения
	MESSAGE_NOT_FOUND = 'MESSAGE_NOT_FOUND',

	// Webhook
	WEBHOOK_ERROR = 'WEBHOOK_ERROR',
	INVALID_WEBHOOK_DATA = 'INVALID_WEBHOOK_DATA',

	// Общие
	VALIDATION_ERROR = 'VALIDATION_ERROR',
	RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
	INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
}
