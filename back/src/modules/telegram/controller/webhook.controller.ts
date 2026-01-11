import { Request, Response } from 'express'
import { WebhookService } from '../service/webhook.service'

export class WebhookController {
	private webhookService: WebhookService

	constructor(webhookService: WebhookService) {
		this.webhookService = webhookService
	}

	// Обработать webhook для всех ботов
	async handleWebhook(req: Request, res: Response) {
		try {
			const update = req.body
			console.log({ '❗❗❗❗❗❗❗': update })
			// Извлекаем токен из заголовков или тела запроса
			const token =
				(req.headers['x-telegram-bot-api-secret-token'] as string) ||
				req.body.token ||
				(req.query.token as string)

			if (!token) {
				return res.status(400).json({
					success: false,
					message: 'Токен бота не найден',
				})
			}

			// Обрабатываем обновление
			await this.webhookService.handleUpdate(update, token)

			res.status(200).json({ success: true })
		} catch (error: any) {
			console.error('Ошибка обработки webhook:', error)
			res.status(500).json({
				success: false,
				message: 'Внутренняя ошибка сервера',
			})
		}
	}

	// Обработать webhook для конкретного бота
	async handleBotWebhook(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const update = req.body

			// Обрабатываем сообщение для конкретного бота
			await this.webhookService.handleMessage(botId, update)

			res.status(200).json({ success: true })
		} catch (error: any) {
			console.error(
				`Ошибка обработки webhook для бота ${req.params.botId}:`,
				error
			)
			res.status(500).json({
				success: false,
				message: 'Внутренняя ошибка сервера',
			})
		}
	}
}
