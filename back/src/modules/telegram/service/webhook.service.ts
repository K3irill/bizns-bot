import { PrismaClient } from '@prisma/client'
import { TelegramAPIService } from './telegram-api.service'
import { Telegraf } from 'telegraf'
import { EncryptionService } from '../../../core/utils/encryption'
import { TelegramBotHandler } from '../../bot-instance/handler/TelegramBotHandler '
interface TelegramUpdate {
	update_id: number
	message?: TelegramMessage
	callback_query?: TelegramCallbackQuery
}

interface TelegramMessage {
	message_id: number
	from: TelegramUser
	chat: TelegramChat
	date: number
	text?: string
	photo?: TelegramPhoto[]
}

interface TelegramCallbackQuery {
	id: string
	from: TelegramUser
	message?: TelegramMessage
	data: string
}

interface TelegramUser {
	id: number
	is_bot: boolean
	first_name: string
	last_name?: string
	username?: string
}

interface TelegramChat {
	id: number
	type: string
	title?: string
	username?: string
}

interface TelegramPhoto {
	file_id: string
	file_unique_id: string
	width: number
	height: number
	file_size?: number
}

export class WebhookService {
	private prisma: PrismaClient
	private telegramAPI: TelegramAPIService
	private registeredBots: Map<string, TelegramBotHandler> = new Map()

	constructor() {
		this.prisma = new PrismaClient()
		this.telegramAPI = new TelegramAPIService()
	}

	// Регистрировать бота для обработки webhook

	registerBot(
		botId: string,
		token: string,
		config: any,
		expressApp: any
	): void {
		const decryptedToken = EncryptionService.isEncrypted(token)
			? EncryptionService.decrypt(token)
			: token

		const bot = new Telegraf(decryptedToken)

		// Команда /start — приветствие + inline-кнопки из конфигурации
		bot.start(async ctx => {
			const greeting = config.messages?.greeting || 'Здравствуйте!'
			await ctx.reply(greeting, {
				reply_markup: {
					inline_keyboard: this.buildInlineKeyboard(config.buttons || []),
				},
			})
		})

		// Обработка текста
		bot.on('text', async ctx => {
			const text = ctx.message?.text?.toLowerCase() || ''
			if (text.includes('корзина')) {
				return ctx.reply(config.messages?.cart_empty || 'Корзина пуста')
			}
			return ctx.reply('Нажмите кнопку ниже для действий', {
				reply_markup: {
					inline_keyboard: this.buildInlineKeyboard(config.buttons || []),
				},
			})
		})

		// Обработка callback_query
		bot.on('callback_query', async ctx => {
			const action = ctx.callbackQuery?.data
			await ctx.answerCbQuery()

			switch (action) {
				case 'show_catalog':
					return ctx.reply('Каталог товаров (в разработке)…')
				case 'show_cart':
					return ctx.reply(config.messages?.cart_empty || 'Корзина пуста')
				default:
					return ctx.reply('Неизвестное действие')
			}
		})

		// Регистрируем webhook обработчик вручную через Express
		const webhookPath = `/api/webhook/${botId}`
		expressApp.post(webhookPath, async (req, res) => {
			try {
				await bot.handleUpdate(req.body)
				res.sendStatus(200)
			} catch (error) {
				console.error(`Ошибка обработки webhook для бота ${botId}:`, error)
				res.sendStatus(500)
			}
		})

		// Сохраняем бота в мапу
		const handler = new TelegramBotHandler(botId, token, config)
		this.registeredBots.set(botId, handler)
		const botData = this.registeredBots.get(botId)
		console.log({ '😎😎😎😎botData': botData })
		console.log(
			`Бот ${botId} успешно зарегистрирован для webhook на ${webhookPath}`
		)
	}

	// Помощник для создания inline клавиатуры
	private buildInlineKeyboard(
		buttons: any[]
	): { text: string; callback_data: string }[][] {
		return buttons.map(btn => [{ text: btn.text, callback_data: btn.action }])
	}

	// Отменить регистрацию бота
	unregisterBot(botId: string): void {
		this.registeredBots.delete(botId)
		console.log(`Бот ${botId} удален из обработки webhook`)
	}

	// Обработать сообщение для конкретного бота
	async handleMessage(botId: string, telegramMessage: any): Promise<void> {
		const botData = this.registeredBots.get(botId)
		if (!botData) {
			console.log(`Бот ${botId} не зарегистрирован`)
			return
		}

		// Находим бота в БД
		const bot = await this.prisma.bot.findUnique({
			where: { id: botId },
			include: {
				template: true,
				messages: true,
				products: true,
			},
		})

		if (!bot || !bot.isActive) {
			console.log(`Бот ${botId} не найден или неактивен`)
			return
		}

		// Обрабатываем сообщение
		await this.handleMessageInternal(telegramMessage.message, bot)
	}

	// Обработать входящее обновление от Telegram
	async handleUpdate(update: TelegramUpdate, botToken: string): Promise<void> {
		console.log({ '❗❗❗❗❗❗❗': update })
		try {
			// Находим бота по токену
			const bot = await this.prisma.bot.findUnique({
				where: { token: botToken },
				include: {
					template: true,
					messages: true,
					products: true,
				},
			})

			if (!bot || !bot.isActive) {
				console.log('Бот не найден или неактивен:', botToken)
				return
			}

			// Обрабатываем сообщение
			if (update.message) {
				await this.handleMessage(update.message, bot)
			}

			// Обрабатываем callback query
			if (update.callback_query) {
				await this.handleCallbackQuery(update.callback_query, bot)
			}
		} catch (error) {
			console.error('Ошибка обработки обновления:', error)
		}
	}

	// Обработать входящее сообщение (внутренний метод)
	private async handleMessageInternal(
		message: TelegramMessage,
		bot: any
	): Promise<void> {
		console.log({ '🪧👈message': message, bot })
		if (!message || !message.from || !message.from.id) {
			console.warn('Некорректное сообщение, пропускаем...')
			return
		}

		const chatId = message.chat.id.toString()
		const text = message.text || ''

		// Сохраняем сообщение в БД
		await this.prisma.message.create({
			data: {
				botId: bot.id,
				type: 'incoming',
				content: text,
			},
		})

		// Обрабатываем команды
		if (text.startsWith('/')) {
			await this.handleCommand(text, chatId, bot)
			return
		}

		// Обрабатываем обычные сообщения в зависимости от шаблона
		await this.handleTemplateMessage(text, chatId, bot)
	}

	// Обработать команды
	private async handleCommand(
		command: string,
		chatId: string,
		bot: any
	): Promise<void> {
		switch (command) {
			case '/start':
				await this.sendGreeting(chatId, bot)
				break
			case '/help':
				await this.sendHelp(chatId, bot)
				break
			case '/menu':
				await this.sendMenu(chatId, bot)
				break
			case '/products':
				await this.sendProducts(chatId, bot)
				break
			default:
				await this.telegramAPI.sendMessage(
					bot.token,
					chatId,
					'Неизвестная команда. Используйте /help для справки.'
				)
		}
	}

	// Обработать сообщения в зависимости от шаблона
	private async handleTemplateMessage(
		text: string,
		chatId: string,
		bot: any
	): Promise<void> {
		const template = bot.template
		console.log({
			'bot-------------------------------------------------------------------------------------------------------':
				bot,
		})
		switch (template.categoryId) {
			case 'shop':
				await this.handleShopMessage(text, chatId, bot)
				break
			case 'booking':
				await this.handleBookingMessage(text, chatId, bot)
				break
			case 'support':
				await this.handleSupportMessage(text, chatId, bot)
				break
			default:
				await this.telegramAPI.sendMessage(
					bot.token,
					chatId,
					'Шаблон не поддерживается.'
				)
		}
	}

	// Обработать сообщения для магазина
	private async handleShopMessage(
		text: string,
		chatId: string,
		bot: any
	): Promise<void> {
		// Поиск товаров
		if (
			text.toLowerCase().includes('найти') ||
			text.toLowerCase().includes('поиск')
		) {
			await this.sendProductSearch(chatId, bot)
			return
		}

		// Показать корзину
		if (
			text.toLowerCase().includes('корзина') ||
			text.toLowerCase().includes('cart')
		) {
			await this.sendCart(chatId, bot)
			return
		}

		// Показать меню
		await this.sendMenu(chatId, bot)
	}

	// Обработать сообщения для записи
	private async handleBookingMessage(
		text: string,
		chatId: string,
		bot: any
	): Promise<void> {
		// Обработка записи на услугу
		if (
			text.toLowerCase().includes('записаться') ||
			text.toLowerCase().includes('запись')
		) {
			await this.sendBookingForm(chatId, bot)
			return
		}

		// Показать доступное время
		if (
			text.toLowerCase().includes('время') ||
			text.toLowerCase().includes('свободно')
		) {
			await this.sendAvailableTime(chatId, bot)
			return
		}

		await this.sendMenu(chatId, bot)
	}

	// Обработать сообщения для поддержки
	private async handleSupportMessage(
		text: string,
		chatId: string,
		bot: any
	): Promise<void> {
		// Создать тикет
		if (
			text.toLowerCase().includes('помощь') ||
			text.toLowerCase().includes('проблема')
		) {
			await this.createSupportTicket(chatId, bot, text)
			return
		}

		await this.sendSupportMenu(chatId, bot)
	}

	// Обработать callback query
	private async handleCallbackQuery(
		callbackQuery: TelegramCallbackQuery,
		bot: any
	): Promise<void> {
		const chatId = callbackQuery.message?.chat.id.toString() || ''
		const data = callbackQuery.data

		// Отвечаем на callback query
		await this.telegramAPI.answerCallbackQuery(bot.token, callbackQuery.id)

		// Обрабатываем данные в зависимости от шаблона
		if (data.startsWith('product_')) {
			const productId = data.replace('product_', '')
			await this.showProductDetails(chatId, bot, productId)
		} else if (data.startsWith('category_')) {
			const category = data.replace('category_', '')
			await this.showCategoryProducts(chatId, bot, category)
		} else if (data.startsWith('book_')) {
			const serviceId = data.replace('book_', '')
			await this.showBookingForm(chatId, bot, serviceId)
		}
	}

	// Отправить приветствие
	private async sendGreeting(chatId: string, bot: any): Promise<void> {
		const greeting =
			bot.messages.find((m: any) => m.type === 'greeting')?.content ||
			`Добро пожаловать в ${bot.name}! 👋\n\nИспользуйте /menu для навигации.`

		await this.telegramAPI.sendMessage(bot.token, chatId, greeting)
	}

	// Отправить помощь
	private async sendHelp(chatId: string, bot: any): Promise<void> {
		const helpText =
			`📚 Доступные команды:\n\n` +
			`/start - Начать работу с ботом\n` +
			`/menu - Показать главное меню\n` +
			`/help - Показать эту справку\n\n` +
			`Для получения дополнительной помощи обратитесь к администратору.`

		await this.telegramAPI.sendMessage(bot.token, chatId, helpText)
	}

	// Отправить меню
	private async sendMenu(chatId: string, bot: any): Promise<void> {
		const template = bot.template
		let menuText = '📋 Главное меню:\n\n'
		let buttons: string[][] = []

		switch (template.category) {
			case 'shop':
				menuText += '🛍️ Магазин товаров'
				buttons = [
					['🛍️ Каталог', '🛒 Корзина'],
					['🔍 Поиск', '📞 Поддержка'],
				]
				break
			case 'booking':
				menuText += '📅 Запись на услуги'
				buttons = [
					['📅 Записаться', '🕐 Свободное время'],
					['📋 Мои записи', '📞 Поддержка'],
				]
				break
			case 'support':
				menuText += '🆘 Служба поддержки'
				buttons = [
					['🆘 Создать тикет', '📋 Мои тикеты'],
					['❓ FAQ', '📞 Связаться'],
				]
				break
		}

		await this.telegramAPI.sendMessageWithKeyboard(
			bot.token,
			chatId,
			menuText,
			buttons
		)
	}

	// Отправить товары
	private async sendProducts(chatId: string, bot: any): Promise<void> {
		const products = bot.products.filter((p: any) => p.isActive)

		if (products.length === 0) {
			await this.telegramAPI.sendMessage(
				bot.token,
				chatId,
				'Товары не найдены.'
			)
			return
		}

		let message = '🛍️ Доступные товары:\n\n'
		const buttons: Array<Array<{ text: string; callback_data: string }>> = []

		products.forEach((product: any) => {
			message += `📦 ${product.name}\n`
			message += `💰 Цена: ${product.price} ₽\n`
			if (product.description) {
				message += `📝 ${product.description}\n`
			}
			message += '\n'

			buttons.push([
				{
					text: `📦 ${product.name}`,
					callback_data: `product_${product.id}`,
				},
			])
		})

		await this.telegramAPI.sendMessageWithInlineKeyboard(
			bot.token,
			chatId,
			message,
			buttons
		)
	}

	// Показать детали товара
	private async showProductDetails(
		chatId: string,
		bot: any,
		productId: string
	): Promise<void> {
		const product = bot.products.find((p: any) => p.id === productId)

		if (!product) {
			await this.telegramAPI.sendMessage(bot.token, chatId, 'Товар не найден.')
			return
		}

		let message = `📦 ${product.name}\n\n`
		message += `💰 Цена: ${product.price} ₽\n`
		if (product.description) {
			message += `📝 ${product.description}\n\n`
		}

		const buttons: Array<Array<{ text: string; callback_data: string }>> = [
			[
				{
					text: '🛒 Добавить в корзину',
					callback_data: `add_to_cart_${product.id}`,
				},
			],
			[{ text: '🔙 Назад к каталогу', callback_data: 'back_to_catalog' }],
		]

		await this.telegramAPI.sendMessageWithInlineKeyboard(
			bot.token,
			chatId,
			message,
			buttons
		)
	}

	// Отправить поиск товаров
	private async sendProductSearch(chatId: string, bot: any): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			'🔍 Введите название товара для поиска:'
		)
	}

	// Отправить корзину
	private async sendCart(chatId: string, bot: any): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			'🛒 Ваша корзина пуста. Добавьте товары из каталога!'
		)
	}

	// Отправить форму записи
	private async sendBookingForm(chatId: string, bot: any): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			'📅 Для записи на услугу, пожалуйста, укажите:\n\n' +
				'1. Желаемую дату\n' +
				'2. Желаемое время\n' +
				'3. Ваше имя\n' +
				'4. Контактный телефон'
		)
	}

	// Отправить доступное время
	private async sendAvailableTime(chatId: string, bot: any): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			'🕐 Свободное время на сегодня:\n\n' +
				'• 09:00 - 10:00\n' +
				'• 14:00 - 15:00\n' +
				'• 18:00 - 19:00\n\n' +
				'Для записи используйте команду /book'
		)
	}

	// Создать тикет поддержки
	private async createSupportTicket(
		chatId: string,
		bot: any,
		message: string
	): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			'🆘 Тикет создан!\n\n' +
				'Ваше сообщение: ' +
				message +
				'\n\n' +
				'Мы ответим вам в ближайшее время.'
		)
	}

	// Отправить меню поддержки
	private async sendSupportMenu(chatId: string, bot: any): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			'🆘 Служба поддержки\n\n' +
				'Опишите вашу проблему, и мы поможем её решить.'
		)
	}

	// Показать товары категории
	private async showCategoryProducts(
		chatId: string,
		bot: any,
		category: string
	): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			`📂 Товары категории: ${category}\n\n` + 'Функция в разработке...'
		)
	}

	// Показать форму записи
	private async showBookingForm(
		chatId: string,
		bot: any,
		serviceId: string
	): Promise<void> {
		await this.telegramAPI.sendMessage(
			bot.token,
			chatId,
			`📅 Запись на услугу ID: ${serviceId}\n\n` + 'Функция в разработке...'
		)
	}
}
