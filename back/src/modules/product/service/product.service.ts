import { PrismaClient } from '@prisma/client'
import {
	CreateProductDto,
	UpdateProductDto,
	ProductFilterDto,
} from '../dto/product.dto'

export class ProductService {
	private prisma: PrismaClient

	constructor() {
		this.prisma = new PrismaClient()
	}

	// Получить продукты бота
	async getBotProducts(
		botId: string,
		userId: string,
		page: number = 1,
		limit: number = 10,
		filters: ProductFilterDto = {}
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
		if (filters.category) {
			where.category = filters.category
		}
		if (filters.isActive !== undefined) {
			where.isActive = filters.isActive
		}

		const [products, total] = await Promise.all([
			this.prisma.product.findMany({
				where,
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
			}),
			this.prisma.product.count({ where }),
		])

		return {
			products,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		}
	}

	// Получить продукт по ID
	async getProductById(id: string, userId: string) {
		const product = await this.prisma.product.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!product) {
			throw new Error('Продукт не найден или у вас нет доступа')
		}

		return product
	}

	// Создать новый продукт
	async createProduct(
		botId: string,
		userId: string,
		productData: CreateProductDto
	) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const product = await this.prisma.product.create({
			data: {
				botId,
				name: productData.name,
				description: productData.description,
				price: productData.price,
				imageUrl: productData.imageUrl,
				category: productData.category,
				stock: productData.stock,
				isActive:
					productData.isActive !== undefined ? productData.isActive : true,
			},
		})

		return product
	}

	// Обновить продукт
	async updateProduct(
		id: string,
		userId: string,
		productData: UpdateProductDto
	) {
		// Проверяем, что продукт принадлежит пользователю
		const existingProduct = await this.prisma.product.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!existingProduct) {
			throw new Error('Продукт не найден или у вас нет доступа')
		}

		const product = await this.prisma.product.update({
			where: { id },
			data: {
				name: productData.name,
				description: productData.description,
				price: productData.price,
				imageUrl: productData.imageUrl,
				category: productData.category,
				stock: productData.stock,
				isActive: productData.isActive,
				updatedAt: new Date(),
			},
		})

		return product
	}

	// Удалить продукт
	async deleteProduct(id: string, userId: string) {
		// Проверяем, что продукт принадлежит пользователю
		const product = await this.prisma.product.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!product) {
			throw new Error('Продукт не найден или у вас нет доступа')
		}

		// Проверяем, нет ли активных заказов с этим продуктом
		const activeOrders = await this.prisma.orderItem.findFirst({
			where: {
				productId: id,
				order: {
					status: { in: ['pending', 'confirmed'] },
				},
			},
		})

		if (activeOrders) {
			throw new Error(
				'Нельзя удалить продукт, который используется в активных заказах'
			)
		}

		await this.prisma.product.delete({
			where: { id },
		})
	}

	// Активировать/деактивировать продукт
	async toggleProductStatus(id: string, userId: string) {
		// Проверяем, что продукт принадлежит пользователю
		const product = await this.prisma.product.findFirst({
			where: {
				id,
				bot: { userId },
			},
		})

		if (!product) {
			throw new Error('Продукт не найден или у вас нет доступа')
		}

		const updatedProduct = await this.prisma.product.update({
			where: { id },
			data: {
				isActive: !product.isActive,
				updatedAt: new Date(),
			},
		})

		return updatedProduct
	}

	// Получить категории продуктов
	async getProductCategories(botId: string, userId: string) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const categories = await this.prisma.product.findMany({
			where: { botId },
			select: {
				category: true,
			},
			distinct: ['category'],
		})

		return categories.map(cat => cat.category).filter(Boolean)
	}

	// Массовое обновление продуктов
	async bulkUpdateProducts(
		botId: string,
		userId: string,
		products: UpdateProductDto[]
	) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		// Проверяем, что все продукты принадлежат этому боту
		const productIds = products.map(p => p.id).filter(Boolean)
		if (productIds.length > 0) {
			const existingProducts = await this.prisma.product.findMany({
				where: {
					id: { in: productIds },
					botId,
				},
			})

			if (existingProducts.length !== productIds.length) {
				throw new Error(
					'Некоторые продукты не найдены или не принадлежат этому боту'
				)
			}
		}

		// Обновляем продукты в транзакции
		const updatedProducts = await this.prisma.$transaction(async prisma => {
			const results = []

			for (const productData of products) {
				if (productData.id) {
					// Обновляем существующий продукт
					const updated = await prisma.product.update({
						where: { id: productData.id },
						data: {
							name: productData.name,
							description: productData.description,
							price: productData.price,
							imageUrl: productData.imageUrl,
							category: productData.category,
							stock: productData.stock,
							isActive: productData.isActive,
							updatedAt: new Date(),
						},
					})
					results.push(updated)
				} else {
					// Создаем новый продукт
					const created = await prisma.product.create({
						data: {
							botId,
							name: productData.name!,
							description: productData.description,
							price: productData.price!,
							imageUrl: productData.imageUrl,
							category: productData.category,
							stock: productData.stock,
							isActive:
								productData.isActive !== undefined
									? productData.isActive
									: true,
						},
					})
					results.push(created)
				}
			}

			return results
		})

		return updatedProducts
	}

	// Получить статистику продуктов
	async getProductStats(botId: string, userId: string) {
		// Проверяем, что бот принадлежит пользователю
		const bot = await this.prisma.bot.findFirst({
			where: { id: botId, userId },
		})

		if (!bot) {
			throw new Error('Бот не найден или у вас нет доступа')
		}

		const [totalProducts, activeProducts, lowStockProducts, topProducts] =
			await Promise.all([
				// Общее количество продуктов
				this.prisma.product.count({ where: { botId } }),

				// Активные продукты
				this.prisma.product.count({
					where: { botId, isActive: true },
				}),

				// Продукты с низким остатком
				this.prisma.product.count({
					where: {
						botId,
						stock: {
							not: null,
							lt: 10,
						},
					},
				}),

				// Топ продуктов по продажам
				this.prisma.product.findMany({
					where: { botId },
					include: {
						_count: {
							select: {
								orderItems: true,
							},
						},
					},
					orderBy: {
						orderItems: {
							_count: 'desc',
						},
					},
					take: 5,
				}),
			])

		return {
			totalProducts,
			activeProducts,
			lowStockProducts,
			topProducts,
		}
	}
}
