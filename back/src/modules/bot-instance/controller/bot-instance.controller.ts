import { Request, Response } from 'express'
import { BotInstanceService } from '../service/bot-instance.service'
import { StartBotDto, StopBotDto, RestartBotDto } from '../dto/bot-instance.dto'

export class BotInstanceController {
	private botInstanceService: BotInstanceService

	constructor(botInstanceService: BotInstanceService) {
		this.botInstanceService = botInstanceService
	}

	// Запустить бота
	async startBot(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Требуется авторизация',
				})
			}

			const instance = await this.botInstanceService.startBot(botId)

			res.json({
				success: true,
				data: instance,
				message: 'Бот успешно запущен',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Остановить бота
	async stopBot(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Требуется авторизация',
				})
			}

			const instance = await this.botInstanceService.stopBot(botId)

			res.json({
				success: true,
				data: instance,
				message: 'Бот успешно остановлен',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Перезапустить бота
	async restartBot(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Требуется авторизация',
				})
			}

			const instance = await this.botInstanceService.restartBot(botId)

			res.json({
				success: true,
				data: instance,
				message: 'Бот успешно перезапущен',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Получить статус бота
	async getBotStatus(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Требуется авторизация',
				})
			}

			const status = await this.botInstanceService.getBotStatus(botId)

			res.json({
				success: true,
				data: status,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Получить логи бота
	async getBotLogs(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const { limit = 100, offset = 0 } = req.query
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Требуется авторизация',
				})
			}

			const logs = await this.botInstanceService.getBotLogs(
				botId,
				Number(limit),
				Number(offset)
			)

			res.json({
				success: true,
				data: logs,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	async getFullConfig(req: Request, res: Response) {
		try {
			const botId = req.params.id
			const config = await this.botInstanceService.getFullConfig(botId)
			res.json(config)
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Обновить часть конфигурации
	async updateConfigSection(req: Request, res: Response) {
		try {
			const botId = req.params.id
			const { section, data } = req.body
			const updated = await this.botInstanceService.updateConfigSection(
				botId,
				section,
				data
			)
			res.json(updated)
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Управление кнопками
	async manageButtons(req: Request, res: Response) {
		try {
			const botId = req.params.id
			const { action, buttonData } = req.body
			const result = await this.botInstanceService.manageButtons(
				botId,
				action,
				buttonData
			)
			res.json(result)
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}

	// Управление товарами/услугами
	async manageProducts(req: Request, res: Response) {
		try {
			const botId = req.params.id
			const { action, productData } = req.body
			const result = await this.botInstanceService.manageProducts(
				botId,
				action,
				productData
			)
			res.json(result)
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message,
			})
		}
	}
}
