import axios from 'axios'
import { EncryptionService } from '../../../core/utils/encryption'

export class TelegramAPIService {
	private baseUrl = 'https://api.telegram.org/bot'

	private async handleButtonAction(bot: any, button: any, ctx: any) {
		switch (button.action) {
			case 'show_products':
				const products = bot.products
				if (products.length > 0) {
					const message = products
						.map(p => `${p.name} - ${p.price} ₽`)
						.join('\n')
					ctx.reply(message)
				} else {
					ctx.reply('Товары не найдены')
				}
				break
			// Другие действия...
		}
	}
	// Проверить валидность токена бота
	async validateToken(token: string): Promise<boolean> {
		try {
			// Use raw token for validation (Telegram API needs raw token)
			const rawToken = EncryptionService.isEncrypted(token)
				? EncryptionService.decrypt(token)
				: token

			if (!this.isValidTokenFormat(rawToken)) {
				console.error('Invalid token format')
				return false
			}

			const response = await axios.get(`${this.baseUrl}${rawToken}/getMe`)
			return response.status === 200 && response.data.ok
		} catch (error) {
			console.error('Token validation error:', error)
			return false
		}
	}
	private isValidTokenFormat(token: string): boolean {
		// Basic validation for Telegram bot token format
		return /^\d+:[a-zA-Z0-9_-]+$/.test(token)
	}

	// Установить webhook для бота
	async setWebhook(token: string, webhookUrl: string): Promise<boolean> {
		try {
			// Расшифровываем токен если он зашифрован
			const decryptedToken = EncryptionService.isEncrypted(token)
				? EncryptionService.decrypt(token)
				: token

			const response = await axios.post(
				`${this.baseUrl}${decryptedToken}/setWebhook`,
				{
					url: webhookUrl,
					allowed_updates: ['message', 'callback_query'],
				}
			)
			return response.status === 200 && response.data.ok
		} catch (error) {
			console.error('Ошибка установки webhook:', error)
			return false
		}
	}

	// Удалить webhook для бота
	async deleteWebhook(token: string): Promise<boolean> {
		try {
			// Расшифровываем токен если он зашифрован
			const decryptedToken = EncryptionService.isEncrypted(token)
				? EncryptionService.decrypt(token)
				: token

			const response = await axios.post(
				`${this.baseUrl}${decryptedToken}/deleteWebhook`
			)
			return response.status === 200 && response.data.ok
		} catch (error) {
			console.error('Ошибка удаления webhook:', error)
			return false
		}
	}

	// Отправить сообщение
	async sendMessage(
		token: string,
		chatId: string,
		text: string,
		replyMarkup?: any
	): Promise<boolean> {
		try {
			// Расшифровываем токен если он зашифрован
			const decryptedToken = EncryptionService.isEncrypted(token)
				? EncryptionService.decrypt(token)
				: token

			const payload: any = {
				chat_id: chatId,
				text: text,
				parse_mode: 'HTML',
			}

			if (replyMarkup) {
				payload.reply_markup = replyMarkup
			}

			const response = await axios.post(
				`${this.baseUrl}${decryptedToken}/sendMessage`,
				payload
			)
			return response.status === 200 && response.data.ok
		} catch (error) {
			console.error('Ошибка отправки сообщения:', error)
			return false
		}
	}

	// Отправить сообщение с клавиатурой
	async sendMessageWithKeyboard(
		token: string,
		chatId: string,
		text: string,
		buttons: string[][]
	): Promise<boolean> {
		const keyboard = {
			keyboard: buttons.map(row => row.map(button => ({ text: button }))),
			resize_keyboard: true,
			one_time_keyboard: false,
		}

		return this.sendMessage(token, chatId, text, keyboard)
	}

	// Отправить inline клавиатуру
	async sendMessageWithInlineKeyboard(
		token: string,
		chatId: string,
		text: string,
		buttons: Array<Array<{ text: string; callback_data: string }>>
	): Promise<boolean> {
		const inlineKeyboard = {
			inline_keyboard: buttons,
		}

		return this.sendMessage(token, chatId, text, inlineKeyboard)
	}

	// Получить информацию о боте
	async getBotInfo(token: string) {
		try {
			// Расшифровываем токен если он зашифрован
			const decryptedToken = EncryptionService.isEncrypted(token)
				? EncryptionService.decrypt(token)
				: token

			const response = await axios.get(`${this.baseUrl}${decryptedToken}/getMe`)
			if (response.status === 200 && response.data.ok) {
				return response.data.result
			}
			return null
		} catch (error) {
			console.error('Ошибка получения информации о боте:', error)
			return null
		}
	}

	// Получить webhook информацию
	async getWebhookInfo(token: string) {
		try {
			const response = await axios.get(`${this.baseUrl}${token}/getWebhookInfo`)
			if (response.status === 200 && response.data.ok) {
				return response.data.result
			}
			return null
		} catch (error) {
			console.error('Ошибка получения информации о webhook:', error)
			return null
		}
	}

	// Ответить на callback query
	async answerCallbackQuery(
		token: string,
		callbackQueryId: string,
		text?: string,
		showAlert: boolean = false
	): Promise<boolean> {
		try {
			const payload: any = {
				callback_query_id: callbackQueryId,
			}

			if (text) {
				payload.text = text
			}

			if (showAlert) {
				payload.show_alert = showAlert
			}

			const response = await axios.post(
				`${this.baseUrl}${token}/answerCallbackQuery`,
				payload
			)
			return response.status === 200 && response.data.ok
		} catch (error) {
			console.error('Ошибка ответа на callback query:', error)
			return false
		}
	}

	// Отправить фото
	async sendPhoto(
		token: string,
		chatId: string,
		photo: string,
		caption?: string,
		replyMarkup?: any
	): Promise<boolean> {
		try {
			const payload: any = {
				chat_id: chatId,
				photo: photo,
			}

			if (caption) {
				payload.caption = caption
			}

			if (replyMarkup) {
				payload.reply_markup = replyMarkup
			}

			const response = await axios.post(
				`${this.baseUrl}${token}/sendPhoto`,
				payload
			)
			return response.status === 200 && response.data.ok
		} catch (error) {
			console.error('Ошибка отправки фото:', error)
			return false
		}
	}
}
