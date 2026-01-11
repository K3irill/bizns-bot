import { PrismaClient } from '@prisma/client'
import {
	BotDto,
	UpdateBotDto,
	ConnectBotDto,
	BotStatsDto,
} from '../dto/bot.dto'
import { TelegramAPIService } from '../../telegram/service/telegram-api.service'
import { EncryptionService } from '../../../core/utils/encryption'

export class BotService {
	private prisma: PrismaClient
	private telegramAPI: TelegramAPIService

	constructor() {
		this.prisma = new PrismaClient()
		this.telegramAPI = new TelegramAPIService()
	}

	async getBot(botData: BotDto) {
		// Существующий метод
		return await this.prisma.bot.findFirst({
			where: botData,
		})
	}

	async createBot(botData: BotDto) {
		// 1. Находим пользователя и шаблон в одной транзакции
		const [user, template] = await Promise.all([
			this.prisma.user.findUnique({
				where: { telegramId: botData.userId },
			}),
			this.prisma.template.findUnique({
				where: { id: botData.templateId },
			}),
		])

		if (!user) {
			throw new Error('Пользователь с таким telegramId не найден')
		}

		if (!template) {
			throw new Error('Шаблон не найден')
		}

		// 2. Создаем бота и все связанные данные в одной транзакции
		return await this.prisma.$transaction(async prisma => {
			// Базовый конфиг с мержем дефолтных значений
			const defaultConfig = {
				...(template.config || {}),
				botName: botData.name,
				createdAt: new Date().toISOString(),
			}

			// Создаем бота
			const bot = await prisma.bot.create({
				data: {
					name: botData.name,
					templateId: template.id,
					userId: user.id,
					userTelegramId: user.telegramId,
					config: defaultConfig,
					isActive: false, // По умолчанию неактивен до подключения токена
				},
			})

			// 3. Копируем дефолтные сущности из шаблона
			const creationPromises = []

			// Кнопки
			if (template.config?.buttons) {
				creationPromises.push(
					prisma.button.createMany({
						data: template.config.buttons.map((btn, index) => ({
							botId: bot.id,
							text: btn.text,
							action: btn.action,
							type: btn.type || 'inline',
							order: btn.order ?? index,
							isActive: btn.isActive ?? true,
						})),
						skipDuplicates: true,
					})
				)
			}

			// Продукты
			if (template.config?.products) {
				creationPromises.push(
					prisma.product.createMany({
						data: template.config.products.map(prod => ({
							botId: bot.id,
							name: prod.name,
							description: prod.description || '',
							price: prod.price || 0,
							imageUrl: prod.imageUrl || '',
							category: prod.category || null,
							stock: prod.stock ?? null,
							isActive: prod.isActive ?? true,
						})),
						skipDuplicates: true,
					})
				)
			}

			// Сообщения
			if (template.config?.messages) {
				creationPromises.push(
					prisma.message.createMany({
						data: Object.entries(template.config.messages).map(
							([type, content]) => ({
								botId: bot.id,
								type,
								content: content as string,
								language: 'ru', // или из конфига шаблона
							})
						),
						skipDuplicates: true,
					})
				)
			}

			await Promise.all(creationPromises)

			return {
				...bot,
				message: `Бот "${bot.name}" успешно создан. Теперь подключите токен от BotFather.`,
			}
		})
	}

	// Получить всех ботов пользователя
	async getUserBots(telegramId: string) {
		console.log(telegramId)
		return await this.prisma.bot.findMany({
			where: { userTelegramId: telegramId },
			include: {
				template: true,
				_count: {
					select: {
						messages: true,
						products: true,
						orders: true,
					},
				},
			},
			orderBy: { createdAt: 'desc' },
		})
	}

	// Получить бота по ID
	async getBotById(id: string) {
		const bot = await this.prisma.bot.findUnique({
			where: { id },
			include: {
				template: true,
				messages: true,
				products: true,
				orders: {
					include: {
						items: {
							include: {
								product: true,
							},
						},
					},
				},
			},
		})

		if (!bot) {
			throw new Error('Бот не найден')
		}

		return bot
	}

	// Обновить бота
	async updateBot(id: string, botData: UpdateBotDto) {
		await this.getBotById(id)

		return await this.prisma.bot.update({
			where: { id },
			data: botData,
		})
	}

	// Подключить бота через токен
	async connectBot(id: string, connectData: ConnectBotDto) {
		const bot = await this.getBotById(id)

		// First validate the raw token
		const isValidToken = await this.telegramAPI.validateToken(connectData.token)
		if (!isValidToken) {
			throw new Error('Неверный токен бота')
		}

		// Encrypt the token only if it's not already encrypted
		const encryptedToken = EncryptionService.isEncrypted(connectData.token)
			? connectData.token
			: EncryptionService.encrypt(connectData.token)

		// Update bot with encrypted token
		const updatedBot = await this.prisma.bot.update({
			where: { id },
			data: {
				token: encryptedToken,
				isActive: true,
			},
		})

		// Set webhook using the raw token (Telegram API needs raw token)
		if (connectData.webhookUrl) {
			await this.telegramAPI.setWebhook(
				connectData.token, // Use raw token here
				connectData.webhookUrl
			)
		}

		return {
			bot: updatedBot,
			message: 'Бот успешно подключен и активирован',
		}
	}

	// Активировать/деактивировать бота
	async toggleBotStatus(id: string, isActive: boolean) {
		await this.getBotById(id)

		return await this.prisma.bot.update({
			where: { id },
			data: { isActive },
		})
	}

	// Удалить бота
	async deleteBot(id: string) {
		const bot = await this.getBotById(id)

		// Удаляем webhook если бот активен
		if (bot.isActive && bot.token) {
			try {
				await this.prisma.$transaction([
					this.prisma.botWebhook.deleteMany({ where: { botId: id } }),
					this.prisma.botStats.deleteMany({ where: { botId: id } }),
					this.prisma.button.deleteMany({ where: { botId: id } }),
					this.prisma.orderItem.deleteMany({
						where: {
							order: {
								botId: id,
							},
						},
					}),
					this.prisma.order.deleteMany({ where: { botId: id } }),
					this.prisma.product.deleteMany({ where: { botId: id } }),
					this.prisma.message.deleteMany({ where: { botId: id } }),

					// Теперь можно удалить самого бота
					this.prisma.bot.delete({ where: { id } }),
				])

				await this.telegramAPI.deleteWebhook(bot.token)
			} catch (error) {
				console.error('Ошибка при удалении webhook:', error)
			}
		}

		// Удаляем бота и все связанные данные
		await this.prisma.bot.delete({
			where: { id },
		})
	}

	// Получить статистику бота
	async getBotStats(id: string): Promise<BotStatsDto> {
		const bot = await this.getBotById(id)

		const [totalMessages, totalProducts, totalOrders, revenue] =
			await Promise.all([
				this.prisma.message.count({ where: { botId: id } }),
				this.prisma.product.count({ where: { botId: id } }),
				this.prisma.order.count({ where: { botId: id } }),
				this.prisma.order.aggregate({
					where: {
						botId: id,
						status: 'completed',
					},
					_sum: { total: true },
				}),
			])

		// Получаем последнюю активность
		const lastMessage = await this.prisma.message.findFirst({
			where: { botId: id },
			orderBy: { createdAt: 'desc' },
		})

		const lastOrder = await this.prisma.order.findFirst({
			where: { botId: id },
			orderBy: { createdAt: 'desc' },
		})

		const lastActivity =
			lastMessage?.createdAt || lastOrder?.createdAt || bot.createdAt

		return {
			totalUsers: 0, // TODO: Реализовать подсчет уникальных пользователей
			totalMessages,
			totalOrders,
			revenue: revenue._sum.total || 0,
			lastActivity,
		}
	}

	// Получить конфигурацию бота
	async getBotConfig(id: string) {
		const bot = await this.getBotById(id)

		// Получаем сообщения и продукты для конфигурации
		const [messages, products] = await Promise.all([
			this.prisma.message.findMany({
				where: { botId: id },
				orderBy: { createdAt: 'desc' },
			}),
			this.prisma.product.findMany({
				where: { botId: id, isActive: true },
				orderBy: { createdAt: 'desc' },
			}),
		])

		return {
			greeting: messages.find(m => m.type === 'greeting')?.content || '',
			menu: messages.filter(m => m.type === 'menu').map(m => m.content),
			products: products.map(p => ({
				name: p.name,
				description: p.description,
				price: p.price,
				imageUrl: p.imageUrl,
				isActive: p.isActive,
			})),
		}
	}

	// Обновить конфигурацию бота
	async updateBotConfig(id: string, config: any) {
		await this.getBotById(id)

		// Обновляем или создаем сообщения
		if (config.greeting) {
			// Сначала ищем существующее сообщение
			const existingMessage = await this.prisma.message.findFirst({
				where: {
					botId: id,
					type: 'greeting',
				},
			})

			if (existingMessage) {
				// Обновляем существующее сообщение
				await this.prisma.message.update({
					where: { id: existingMessage.id },
					data: { content: config.greeting },
				})
			} else {
				// Создаем новое сообщение
				await this.prisma.message.create({
					data: {
						botId: id,
						type: 'greeting',
						content: config.greeting,
					},
				})
			}
		}

		// Обновляем продукты если они есть
		if (config.products && Array.isArray(config.products)) {
			for (const product of config.products) {
				if (product.id) {
					// Обновляем существующий продукт
					await this.prisma.product.update({
						where: { id: product.id },
						data: {
							name: product.name,
							description: product.description,
							price: product.price,
							imageUrl: product.imageUrl,
							isActive: product.isActive,
						},
					})
				} else {
					// Создаем новый продукт
					await this.prisma.product.create({
						data: {
							botId: id,
							name: product.name,
							description: product.description,
							price: product.price,
							imageUrl: product.imageUrl,
							isActive: product.isActive,
						},
					})
				}
			}
		}

		return await this.getBotConfig(id)
	}
}
