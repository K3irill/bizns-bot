import { Request, Response } from 'express'
import { BotService } from '../service/bot.service'
import { BotDto, UpdateBotDto, ConnectBotDto } from '../dto/bot.dto'

export class BotController {
	constructor(private botService: BotService) {}

	async getBot(req: Request, res: Response) {
		try {
			const botData: BotDto = req.body

			const bot = await this.botService.getBot(botData)
			res.status(201).json({
				success: true,
				data: bot,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async createBot(req: Request, res: Response) {
		try {
			const botData: BotDto = req.body

			const bot = await this.botService.createBot(botData)
			res.status(201).json({
				success: true,
				data: bot,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Получить всех ботов пользователя
	async getUserBots(req: Request, res: Response) {
		try {
			const { userId } = req.params
			const bots = await this.botService.getUserBots(userId)
			res.status(200).json({
				success: true,
				data: bots,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Получить бота по ID
	async getBotById(req: Request, res: Response) {
		try {
			const { id } = req.params
			const bot = await this.botService.getBotById(id)
			res.status(200).json({
				success: true,
				data: bot,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Обновить бота
	async updateBot(req: Request, res: Response) {
		try {
			const { id } = req.params
			const botData: UpdateBotDto = req.body
			const bot = await this.botService.updateBot(id, botData)
			res.status(200).json({
				success: true,
				data: bot,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Подключить бота через токен
	async connectBot(req: Request, res: Response) {
		try {
			const { id } = req.params
			const connectData: ConnectBotDto = req.body
			const result = await this.botService.connectBot(id, connectData)
			res.status(200).json({
				success: true,
				data: result,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Активировать/деактивировать бота
	async toggleBotStatus(req: Request, res: Response) {
		try {
			const { id } = req.params
			const { isActive } = req.body
			const bot = await this.botService.toggleBotStatus(id, isActive)
			res.status(200).json({
				success: true,
				data: bot,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Удалить бота
	async deleteBot(req: Request, res: Response) {
		try {
			const { id } = req.params
			await this.botService.deleteBot(id)
			res.status(200).json({
				success: true,
				message: 'Бот успешно удален',
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	// Получить статистику бота
	async getBotStats(req: Request, res: Response) {
		try {
			const { id } = req.params
			const stats = await this.botService.getBotStats(id)
			res.status(200).json({
				success: true,
				data: stats,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}
}
