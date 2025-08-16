import { Request, Response, NextFunction } from 'express'
import { validationResult } from 'express-validator'

export const validateRequest = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const errors = validationResult(req)

	if (!errors.isEmpty()) {
		return res.status(400).json({
			success: false,
			message: 'Validation failed',
			errors: errors.array().map(error => ({
				field: error.path,
				message: error.msg,
				value: error.value,
			})),
		})
	}

	next()
}

// Middleware для проверки обязательных полей
export const requireFields = (fields: string[]) => {
	return (req: Request, res: Response, next: NextFunction) => {
		const missingFields = fields.filter(field => !req.body[field])

		if (missingFields.length > 0) {
			return res.status(400).json({
				success: false,
				message: 'Missing required fields',
				missingFields,
			})
		}

		next()
	}
}

// Middleware для проверки типов данных
export const validateTypes = (typeMap: Record<string, string>) => {
	return (req: Request, res: Response, next: NextFunction) => {
		const errors: any[] = []

		for (const [field, expectedType] of Object.entries(typeMap)) {
			if (req.body[field] !== undefined) {
				const actualType = typeof req.body[field]
				if (actualType !== expectedType) {
					errors.push({
						field,
						message: `Expected ${expectedType}, got ${actualType}`,
						value: req.body[field],
					})
				}
			}
		}

		if (errors.length > 0) {
			return res.status(400).json({
				success: false,
				message: 'Type validation failed',
				errors,
			})
		}

		next()
	}
}
