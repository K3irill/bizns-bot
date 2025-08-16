import { PrismaClient } from '@prisma/client'
import { TelegramAPIService } from '../../telegram/service/telegram-api.service'
import { WebhookService } from '../../telegram/service/webhook.service'
import { EventEmitter } from 'events'

interface BotInstance {
	id: string
	token: string
	isRunning: boolean
	startTime?: Date
	messageCount: number
	errorCount: number
}

export class BotInstanceService extends EventEmitter {
	private prisma: PrismaClient
	private telegramAPI: TelegramAPIService
	private webhookService: WebhookService
	private activeBots: Map<string, BotInstance> = new Map()

	constructor() {
		super()
		this.prisma = new PrismaClient()
		this.telegramAPI = new TelegramAPIService()
		this.webhookService = new WebhookService()
	}

	// Запустить бота
	async startBot(botId: string): Promise<BotInstance> {
		// Проверяем, не запущен ли уже бот
		if (this.activeBots.has(botId)) {
			const instance = this.activeBots.get(botId)!
			if (instance.isRunning) {
				throw new Error('Бот уже запущен')
			}
		}

		// Получаем данные бота из БД
		const bot = await this.prisma.bot.findUnique({
			where: { id: botId },
			include: { template: true },
		})

		if (!bot) {
			throw new Error('Бот не найден')
		}

		if (!bot.isActive) {
			throw new Error('Бот не активирован')
		}

		if (!bot.token) {
			throw new Error('Токен бота не установлен')
		}

		// Создаем инстанс бота
		const instance: BotInstance = {
			id: botId,
			token: bot.token,
			isRunning: true,
			startTime: new Date(),
			messageCount: 0,
			errorCount: 0,
		}

		// Сохраняем инстанс
		this.activeBots.set(botId, instance)

		// Устанавливаем webhook
		try {
			const webhookUrl = `${process.env.BASE_URL}/api/webhook/${botId}`
			await this.telegramAPI.setWebhook(bot.token, webhookUrl)

			// Обновляем статус в БД
			await this.prisma.bot.update({
				where: { id: botId },
				data: {
					isRunning: true,
					webhookUrl,
					lastActivity: new Date(),
				},
			})

			// Регистрируем обработчик webhook для этого бота
			this.webhookService.registerBot(botId, bot.token, bot.config)

			this.emit('botStarted', { botId, instance })

			return instance
		} catch (error) {
			// Удаляем инстанс при ошибке
			this.activeBots.delete(botId)
			throw new Error(`Ошибка при запуске бота: ${error}`)
		}
	}

	// Остановить бота
	async stopBot(botId: string): Promise<BotInstance> {
		const instance = this.activeBots.get(botId)
		if (!instance) {
			throw new Error('Бот не запущен')
		}

		if (!instance.isRunning) {
			throw new Error('Бот уже остановлен')
		}

		try {
			// Удаляем webhook
			await this.telegramAPI.deleteWebhook(instance.token)

			// Останавливаем инстанс
			instance.isRunning = false
			this.activeBots.set(botId, instance)

			// Обновляем статус в БД
			await this.prisma.bot.update({
				where: { id: botId },
				data: { isRunning: false },
			})

			// Удаляем обработчик webhook
			this.webhookService.unregisterBot(botId)

			this.emit('botStopped', { botId, instance })

			return instance
		} catch (error) {
			throw new Error(`Ошибка при остановке бота: ${error}`)
		}
	}

	// Перезапустить бота
	async restartBot(botId: string): Promise<BotInstance> {
		await this.stopBot(botId)
		return await this.startBot(botId)
	}

	// Получить статус бота
	async getBotStatus(botId: string) {
		const instance = this.activeBots.get(botId)
		const bot = await this.prisma.bot.findUnique({
			where: { id: botId },
			select: {
				id: true,
				name: true,
				isActive: true,
				isRunning: true,
				lastActivity: true,
				webhookUrl: true,
			},
		})

		if (!bot) {
			throw new Error('Бот не найден')
		}

		return {
			bot,
			instance: instance || null,
			isOnline: instance?.isRunning || false,
		}
	}

	// Получить логи бота
	async getBotLogs(botId: string, limit: number = 100, offset: number = 0) {
		// Здесь можно реализовать получение логов из БД или файловой системы
		// Пока возвращаем заглушку
		return {
			logs: [],
			total: 0,
			limit,
			offset,
		}
	}

	// Получить все активные боты
	getActiveBots(): BotInstance[] {
		return Array.from(this.activeBots.values()).filter(bot => bot.isRunning)
	}

	// Обработать сообщение (вызывается из webhook)
	async handleMessage(botId: string, message: any) {
		const instance = this.activeBots.get(botId)
		if (!instance || !instance.isRunning) {
			return
		}

		instance.messageCount++

		try {
			// Обновляем последнюю активность
			await this.prisma.bot.update({
				where: { id: botId },
				data: { lastActivity: new Date() },
			})

			// Обрабатываем сообщение через webhook service
			await this.webhookService.handleMessage(botId, message)
		} catch (error) {
			instance.errorCount++
			console.error(`Ошибка при обработке сообщения для бота ${botId}:`, error)
		}
	}

	// Инициализация всех активных ботов при запуске сервера
	async initializeActiveBots() {
		const activeBots = await this.prisma.bot.findMany({
			where: {
				isActive: true,
				isRunning: true,
			},
		})

		for (const bot of activeBots) {
			try {
				await this.startBot(bot.id)
				console.log(`Бот ${bot.name} (${bot.id}) успешно запущен`)
			} catch (error) {
				console.error(`Ошибка при запуске бота ${bot.name} (${bot.id}):`, error)
			}
		}
	}
}
