import { Request, Response } from 'express'
import { MessageService } from '../service/message.service'
import { CreateMessageDto, UpdateMessageDto } from '../dto/message.dto'

export class MessageController {
	private messageService: MessageService

	constructor(messageService: MessageService) {
		this.messageService = messageService
	}

	// Получить все сообщения бота
	async getBotMessages(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { page = 1, limit = 10, type, language } = req.query
			const messages = await this.messageService.getBotMessages(
				botId,
				userId,
				Number(page),
				Number(limit),
				{
					type: type as string,
					language: language as string,
				}
			)

			res.status(200).json({
				success: true,
				data: messages,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении сообщений',
			})
		}
	}

	// Получить сообщение по ID
	async getMessageById(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const message = await this.messageService.getMessageById(id, userId)

			res.status(200).json({
				success: true,
				data: message,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении сообщения',
			})
		}
	}

	// Создать новое сообщение
	async createMessage(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const messageData: CreateMessageDto = req.body
			const message = await this.messageService.createMessage(
				botId,
				userId,
				messageData
			)

			res.status(201).json({
				success: true,
				data: message,
				message: 'Сообщение успешно создано',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при создании сообщения',
			})
		}
	}

	// Обновить сообщение
	async updateMessage(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const messageData: UpdateMessageDto = req.body
			const message = await this.messageService.updateMessage(
				id,
				userId,
				messageData
			)

			res.status(200).json({
				success: true,
				data: message,
				message: 'Сообщение успешно обновлено',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при обновлении сообщения',
			})
		}
	}

	// Удалить сообщение
	async deleteMessage(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			await this.messageService.deleteMessage(id, userId)

			res.status(200).json({
				success: true,
				message: 'Сообщение успешно удалено',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при удалении сообщения',
			})
		}
	}

	// Активировать/деактивировать сообщение
	async toggleMessageStatus(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const message = await this.messageService.toggleMessageStatus(id, userId)

			res.status(200).json({
				success: true,
				data: message,
				message: `Сообщение ${
					message.isActive ? 'активировано' : 'деактивировано'
				}`,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при изменении статуса сообщения',
			})
		}
	}

	// Получить типы сообщений
	async getMessageTypes(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const types = await this.messageService.getMessageTypes(botId, userId)

			res.status(200).json({
				success: true,
				data: types,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении типов сообщений',
			})
		}
	}

	// Массовое обновление сообщений
	async bulkUpdateMessages(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { messages } = req.body
			const result = await this.messageService.bulkUpdateMessages(
				botId,
				userId,
				messages
			)

			res.status(200).json({
				success: true,
				data: result,
				message: 'Сообщения успешно обновлены',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при массовом обновлении сообщений',
			})
		}
	}
}
