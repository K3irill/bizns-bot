import { Request, Response } from 'express'
import { OrderService } from '../service/order.service'
import {
	CreateOrderDto,
	UpdateOrderDto,
	OrderFilterDto,
} from '../dto/order.dto'

export class OrderController {
	private orderService: OrderService

	constructor(orderService: OrderService) {
		this.orderService = orderService
	}

	// Получить все заказы пользователя
	async getUserOrders(req: Request, res: Response) {
		try {
			const userId = req.user?.id
			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { page = 1, limit = 10, status, botId } = req.query
			const filters: OrderFilterDto = {
				status: status as string,
				botId: botId as string,
			}

			const orders = await this.orderService.getUserOrders(
				userId,
				Number(page),
				Number(limit),
				filters
			)

			res.status(200).json({
				success: true,
				data: orders,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении заказов',
			})
		}
	}

	// Получить заказы конкретного бота
	async getBotOrders(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { page = 1, limit = 10, status } = req.query
			const filters: OrderFilterDto = {
				status: status as string,
			}

			const orders = await this.orderService.getBotOrders(
				botId,
				userId,
				Number(page),
				Number(limit),
				filters
			)

			res.status(200).json({
				success: true,
				data: orders,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении заказов бота',
			})
		}
	}

	// Получить заказ по ID
	async getOrderById(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const order = await this.orderService.getOrderById(id, userId)

			res.status(200).json({
				success: true,
				data: order,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении заказа',
			})
		}
	}

	// Создать новый заказ (из Telegram)
	async createOrder(req: Request, res: Response) {
		try {
			const orderData: CreateOrderDto = req.body
			const order = await this.orderService.createOrder(orderData)

			res.status(201).json({
				success: true,
				data: order,
				message: 'Заказ успешно создан',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при создании заказа',
			})
		}
	}

	// Обновить статус заказа
	async updateOrderStatus(req: Request, res: Response) {
		try {
			const { id } = req.params
			const { status, notes } = req.body
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const updateData: UpdateOrderDto = { status, notes }
			const order = await this.orderService.updateOrderStatus(
				id,
				userId,
				updateData
			)

			res.status(200).json({
				success: true,
				data: order,
				message: 'Статус заказа обновлен',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при обновлении заказа',
			})
		}
	}

	// Получить статистику заказов
	async getOrderStats(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const stats = await this.orderService.getOrderStats(botId, userId)

			res.status(200).json({
				success: true,
				data: stats,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении статистики',
			})
		}
	}

	// Экспорт заказов в CSV
	async exportOrders(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { startDate, endDate, status } = req.query
			const filters: OrderFilterDto = {
				status: status as string,
				startDate: startDate as string,
				endDate: endDate as string,
			}

			const csvData = await this.orderService.exportOrdersToCSV(
				botId,
				userId,
				filters
			)

			res.setHeader('Content-Type', 'text/csv')
			res.setHeader(
				'Content-Disposition',
				`attachment; filename=orders-${botId}-${
					new Date().toISOString().split('T')[0]
				}.csv`
			)
			res.status(200).send(csvData)
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при экспорте заказов',
			})
		}
	}
}
