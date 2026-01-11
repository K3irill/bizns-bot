import { TelegramAPIService } from '../../telegram/service/telegram-api.service'

export class TelegramBotHandler {
	private telegramAPI: TelegramAPIService

	constructor(
		private botId: string,
		private token: string,
		private config: any
	) {
		this.telegramAPI = new TelegramAPIService()
	}

	async handle(update: any) {
		if (update.message) {
			await this.handleMessage(update.message)
		} else if (update.callback_query) {
			await this.handleCallback(update.callback_query)
		}
	}

	private async handleMessage(message: any) {
		const chatId = message.chat.id
		const text = message.text

		// Пример логики
		if (text === '/start') {
			await this.telegramAPI.sendMessage(
				this.token,
				chatId,
				this.config?.settings?.startMessage || 'Добро пожаловать!'
			)
		} else {
			await this.telegramAPI.sendMessage(
				this.token,
				chatId,
				`Вы написали: ${text}`
			)
		}
	}

	private async handleCallback(callback: any) {
		const chatId = callback.message.chat.id
		const data = callback.data

		await this.telegramAPI.answerCallbackQuery(this.token, callback.id)

		if (data === 'show_products') {
			const products = this.config?.products || []
			const message =
				products.length > 0
					? products.map(p => `${p.name} - ${p.price} ₽`).join('\n')
					: 'Товары не найдены'
			await this.telegramAPI.sendMessage(this.token, chatId, message)
		}
	}
}
