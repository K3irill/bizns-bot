import { PrismaClient } from '@prisma/client'
import {
	CreateOrderDto,
	UpdateOrderDto,
	OrderFilterDto,
	OrderStatsDto,
} from '../dto/order.dto'

export class OrderService {
	private prisma: PrismaClient

	constructor() {
		this.prisma = new PrismaClient()
	}

	// Получить заказы пользователя
	async getUserOrders(
		userId: string,
		page: number = 1,
		limit: number = 10,
		filters: OrderFilterDto = {}
	) {
		const skip = (page - 1) * limit
		const where: any = {
			user: { id: userId },
		}

		// Применяем фильтры
		if (filters.status) {
			where.status = filters.status
		}
		if (filters.botId) {
			where.botId = filters.botId
		}
		if (filters.startDate) {
			where.createdAt = {
				...where.createdAt,
				gte: new Date(filters.startDate),
			}
		}
		if (filters.endDate) {
			where.createdAt = {
				...where.createdAt,
				lte: new Date(filters.endDate),
			}
		}

		const [orders, total] = await Promise.all([
			this.prisma.order.findMany({
				where,
				include: {
					bot: {
						select: {
							id: true,
							name: true,
						},
					},
					items: {
						include: {
							product: {
								select: {
									id: true,
									name: true,
									price: true,
								},
							},
						},
					},
				},
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
			}),
			this.prisma.order.count({ where }),
		])

		return {
			orders,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		}
	}

	// Получить заказы конкретного бота
	async getBotOrders(
		botId: string,
		userId: string,
		page: number = 1,
		limit: number = 10,
		filters: OrderFilterDto = {}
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
		if (filters.status) {
			where.status = filters.status
		}
		if (filters.startDate) {
			where.createdAt = {
				...where.createdAt,
				gte: new Date(filters.startDate),
			}
		}
		if (filters.endDate) {
			where.createdAt = {
				...where.createdAt,
				lte: new Date(filters.endDate),
			}
		}

		const [orders, total] = await Promise.all([
			this.prisma.order.findMany({
				where,
				include: {
					items: {
						include: {
							product: {
								select: {
									id: true,
									name: true,
									price: true,
								},
							},
						},
					},
				},
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
			}),
			this.prisma.order.count({ where }),
		])

		return {
			orders,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		}
	}

	// Получить заказ по ID
	async getOrderById(id: string, userId: string) {
		const order = await this.prisma.order.findFirst({
			where: {
				id,
				user: { id: userId },
			},
			include: {
				bot: {
					select: {
						id: true,
						name: true,
					},
				},
				items: {
					include: {
						product: {
							select: {
								id: true,
								name: true,
								description: true,
								price: true,
								imageUrl: true,
							},
						},
					},
				},
			},
		})

		if (!order) {
			throw new Error('Заказ не найден')
		}

		return order
	}

	// Создать новый заказ
	async createOrder(orderData: CreateOrderDto) {
		const { botId, userId, username, items, total, notes } = orderData

		// Проверяем существование бота
		const bot = await this.prisma.bot.findUnique({
			where: { id: botId },
		})

		if (!bot) {
			throw new Error('Бот не найден')
		}

		// Проверяем существование продуктов
		const productIds = items.map(item => item.productId)
		const products = await this.prisma.product.findMany({
			where: {
				id: { in: productIds },
				botId,
			},
		})

		if (products.length !== productIds.length) {
			throw new Error('Некоторые продукты не найдены')
		}

		// Создаем заказ с транзакцией
		const order = await this.prisma.$transaction(async prisma => {
			// Создаем заказ
			const newOrder = await prisma.order.create({
				data: {
					botId,
					userId,
					username,
					status: 'pending',
					total,
					notes,
					currency: 'RUB',
				},
			})

			// Создаем элементы заказа
			const orderItems = await Promise.all(
				items.map(item =>
					prisma.orderItem.create({
						data: {
							orderId: newOrder.id,
							productId: item.productId,
							quantity: item.quantity,
							price: item.price,
						},
					})
				)
			)

			return {
				...newOrder,
				items: orderItems,
			}
		})

		return order
	}

	// Обновить статус заказа
	async updateOrderStatus(
		id: string,
		userId: string,
		updateData: UpdateOrderDto
	) {
		// Проверяем, что заказ принадлежит пользователю
		const order = await this.prisma.order.findFirst({
			where: {
				id,
				user: { id: userId },
			},
		})

		if (!order) {
			throw new Error('Заказ не найден или у вас нет доступа')
		}

		const updatedOrder = await this.prisma.order.update({
			where: { id },
			data: {
				status: updateData.status,
				notes: updateData.notes,
				updatedAt: new Date(),
			},
			include: {
				items: {
					include: {
						product: true,
					},
				},
			},
		})

		return updatedOrder
	}

	// Получить статистику заказов
	async getOrderStats(botId: string, userId: string): Promise<OrderStatsDto> {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const [
			totalOrders,
			pendingOrders,
			completedOrders,
			cancelledOrders,
			totalRevenue,
			monthlyRevenue,
			recentOrders,
		] = await Promise.all([
			// Общее количество заказов
			this.prisma.order.count({ where: { botId } }),

			// Ожидающие заказы
			this.prisma.order.count({
				where: { botId, status: 'pending' },
			}),

			// Завершенные заказы
			this.prisma.order.count({
				where: { botId, status: 'completed' },
			}),

			// Отмененные заказы
			this.prisma.order.count({
				where: { botId, status: 'cancelled' },
			}),

			// Общая выручка
			this.prisma.order.aggregate({
				where: {
					botId,
					status: 'completed',
				},
				_sum: { total: true },
			}),

			// Выручка за текущий месяц
			this.prisma.order.aggregate({
				where: {
					botId,
					status: 'completed',
					createdAt: {
						gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
					},
				},
				_sum: { total: true },
			}),

			// Последние заказы
			this.prisma.order.findMany({
				where: { botId },
				orderBy: { createdAt: 'desc' },
				take: 5,
				include: {
					items: {
						include: {
							product: {
								select: {
									name: true,
									price: true,
								},
							},
						},
					},
				},
			}),
		])

		return {
			totalOrders,
			pendingOrders,
			completedOrders,
			cancelledOrders,
			totalRevenue: totalRevenue._sum.total || 0,
			monthlyRevenue: monthlyRevenue._sum.total || 0,
			recentOrders,
		}
	}

	// Экспорт заказов в CSV
	async exportOrdersToCSV(
		botId: string,
		userId: string,
		filters: OrderFilterDto = {}
	) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const where: any = { botId }

		// Применяем фильтры
		if (filters.status) {
			where.status = filters.status
		}
		if (filters.startDate) {
			where.createdAt = {
				...where.createdAt,
				gte: new Date(filters.startDate),
			}
		}
		if (filters.endDate) {
			where.createdAt = {
				...where.createdAt,
				lte: new Date(filters.endDate),
			}
		}

		const orders = await this.prisma.order.findMany({
			where,
			include: {
				items: {
					include: {
						product: true,
					},
				},
			},
			orderBy: { createdAt: 'desc' },
		})

		// Формируем CSV
		const headers = [
			'ID заказа',
			'Дата создания',
			'Статус',
			'Пользователь',
			'Товары',
			'Количество',
			'Цена',
			'Общая сумма',
			'Примечания',
		]

		const rows = orders.map(order => {
			const items = order.items
				.map(
					item =>
						`${item.product.name} (${item.quantity} шт. x ${item.price} руб.)`
				)
				.join('; ')

			return [
				order.id,
				order.createdAt.toISOString(),
				order.status,
				order.username || order.userId,
				items,
				order.items.reduce((sum, item) => sum + item.quantity, 0),
				order.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
				order.total,
				order.notes || '',
			]
		})

		const csvContent = [
			headers.join(','),
			...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
		].join('\n')

		return csvContent
	}
}
