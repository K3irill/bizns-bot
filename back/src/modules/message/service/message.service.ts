import { PrismaClient } from '@prisma/client'
import {
	CreateMessageDto,
	UpdateMessageDto,
	MessageFilterDto,
} from '../dto/message.dto'

export class MessageService {
	private prisma: PrismaClient

	constructor() {
		this.prisma = new PrismaClient()
	}

	// Получить сообщения бота
	async getBotMessages(
		botId: string,
		userId: string,
		page: number = 1,
		limit: number = 10,
		filters: MessageFilterDto = {}
	) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const skip = (page - 1) * limit
		const where: any = { botId }

		// Применяем фильтры
		if (filters.type) {
			where.type = filters.type
		}
		if (filters.language) {
			where.language = filters.language
		}

		const [messages, total] = await Promise.all([
			this.prisma.message.findMany({
				where,
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
			}),
			this.prisma.message.count({ where }),
		])

		return {
			messages,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		}
	}

	// Получить сообщение по ID
	async getMessageById(id: string, userId: string) {
		const message = await this.prisma.message.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!message) {
			throw new Error('Сообщение не найдено или у вас нет доступа')
		}

		return message
	}

	// Создать новое сообщение
	async createMessage(
		botId: string,
		userId: string,
		messageData: CreateMessageDto
	) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		// Проверяем, нет ли уже сообщения такого типа
		const existingMessage = await this.prisma.message.findFirst({
			where: {
				botId,
				type: messageData.type,
				language: messageData.language || 'ru',
			},
		})

		if (existingMessage) {
			throw new Error('Сообщение такого типа уже существует')
		}

		const message = await this.prisma.message.create({
			data: {
				botId,
				type: messageData.type,
				content: messageData.content,
				language: messageData.language || 'ru',
				isActive:
					messageData.isActive !== undefined ? messageData.isActive : true,
			},
		})

		return message
	}

	// Обновить сообщение
	async updateMessage(
		id: string,
		userId: string,
		messageData: UpdateMessageDto
	) {
		// Проверяем, что сообщение принадлежит пользователю
		const existingMessage = await this.prisma.message.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!existingMessage) {
			throw new Error('Сообщение не найдено или у вас нет доступа')
		}

		const message = await this.prisma.message.update({
			where: { id },
			data: {
				type: messageData.type,
				content: messageData.content,
				language: messageData.language,
				isActive: messageData.isActive,
				updatedAt: new Date(),
			},
		})

		return message
	}

	// Удалить сообщение
	async deleteMessage(id: string, userId: string) {
		// Проверяем, что сообщение принадлежит пользователю
		const message = await this.prisma.message.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!message) {
			throw new Error('Сообщение не найдено или у вас нет доступа')
		}

		await this.prisma.message.delete({
			where: { id },
		})
	}

	// Активировать/деактивировать сообщение
	async toggleMessageStatus(id: string, userId: string) {
		// Проверяем, что сообщение принадлежит пользователю
		const message = await this.prisma.message.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!message) {
			throw new Error('Сообщение не найдено или у вас нет доступа')
		}

		const updatedMessage = await this.prisma.message.update({
			where: { id },
			data: {
				isActive: !message.isActive,
				updatedAt: new Date(),
			},
		})

		return updatedMessage
	}

	// Получить типы сообщений
	async getMessageTypes(botId: string, userId: string) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const types = await this.prisma.message.findMany({
			where: { botId },
			select: {
				type: true,
			},
			distinct: ['type'],
		})

		return types.map(t => t.type)
	}

	// Массовое обновление сообщений
	async bulkUpdateMessages(
		botId: string,
		userId: string,
		messages: UpdateMessageDto[]
	) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		// Проверяем, что все сообщения принадлежат этому боту
		const messageIds = messages.map(m => m.id).filter(Boolean)
		if (messageIds.length > 0) {
			const existingMessages = await this.prisma.message.findMany({
				where: {
					id: { in: messageIds },
					botId,
				},
			})

			if (existingMessages.length !== messageIds.length) {
				throw new Error(
					'Некоторые сообщения не найдены или не принадлежат этому боту'
				)
			}
		}

		// Обновляем сообщения в транзакции
		const updatedMessages = await this.prisma.$transaction(async prisma => {
			const results = []

			for (const messageData of messages) {
				if (messageData.id) {
					// Обновляем существующее сообщение
					const updated = await prisma.message.update({
						where: { id: messageData.id },
						data: {
							type: messageData.type,
							content: messageData.content,
							language: messageData.language,
							isActive: messageData.isActive,
							updatedAt: new Date(),
						},
					})
					results.push(updated)
				} else {
					// Создаем новое сообщение
					const created = await prisma.message.create({
						data: {
							botId,
							type: messageData.type!,
							content: messageData.content!,
							language: messageData.language || 'ru',
							isActive:
								messageData.isActive !== undefined
									? messageData.isActive
									: true,
						},
					})
					results.push(created)
				}
			}

			return results
		})

		return updatedMessages
	}

	// Получить сообщение по типу и языку
	async getMessageByType(botId: string, type: string, language: string = 'ru') {
		const message = await this.prisma.message.findFirst({
			where: {
				botId,
				type,
				language,
				isActive: true,
			},
		})

		return message
	}
}
