import { Request, Response } from 'express'
import { ProductService } from '../service/product.service'
import {
	CreateProductDto,
	UpdateProductDto,
	ProductFilterDto,
} from '../dto/product.dto'

export class ProductController {
	private productService: ProductService

	constructor(productService: ProductService) {
		this.productService = productService
	}

	// Получить все продукты бота
	async getBotProducts(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { page = 1, limit = 10, category, isActive } = req.query
			const filters: ProductFilterDto = {
				category: category as string,
				isActive: isActive === 'true',
			}

			const products = await this.productService.getBotProducts(
				botId,
				userId,
				Number(page),
				Number(limit),
				filters
			)

			res.status(200).json({
				success: true,
				data: products,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении продуктов',
			})
		}
	}

	// Получить продукт по ID
	async getProductById(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const product = await this.productService.getProductById(id, userId)

			res.status(200).json({
				success: true,
				data: product,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении продукта',
			})
		}
	}

	// Создать новый продукт
	async createProduct(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const productData: CreateProductDto = req.body
			const product = await this.productService.createProduct(
				botId,
				userId,
				productData
			)

			res.status(201).json({
				success: true,
				data: product,
				message: 'Продукт успешно создан',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при создании продукта',
			})
		}
	}

	// Обновить продукт
	async updateProduct(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const productData: UpdateProductDto = req.body
			const product = await this.productService.updateProduct(
				id,
				userId,
				productData
			)

			res.status(200).json({
				success: true,
				data: product,
				message: 'Продукт успешно обновлен',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при обновлении продукта',
			})
		}
	}

	// Удалить продукт
	async deleteProduct(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			await this.productService.deleteProduct(id, userId)

			res.status(200).json({
				success: true,
				message: 'Продукт успешно удален',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при удалении продукта',
			})
		}
	}

	// Активировать/деактивировать продукт
	async toggleProductStatus(req: Request, res: Response) {
		try {
			const { id } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const product = await this.productService.toggleProductStatus(id, userId)

			res.status(200).json({
				success: true,
				data: product,
				message: `Продукт ${
					product.isActive ? 'активирован' : 'деактивирован'
				}`,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при изменении статуса продукта',
			})
		}
	}

	// Получить категории продуктов
	async getProductCategories(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const categories = await this.productService.getProductCategories(
				botId,
				userId
			)

			res.status(200).json({
				success: true,
				data: categories,
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при получении категорий',
			})
		}
	}

	// Массовое обновление продуктов
	async bulkUpdateProducts(req: Request, res: Response) {
		try {
			const { botId } = req.params
			const userId = req.user?.id

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Пользователь не авторизован',
				})
			}

			const { products } = req.body
			const result = await this.productService.bulkUpdateProducts(
				botId,
				userId,
				products
			)

			res.status(200).json({
				success: true,
				data: result,
				message: 'Продукты успешно обновлены',
			})
		} catch (error: any) {
			res.status(400).json({
				success: false,
				message: error.message || 'Ошибка при массовом обновлении продуктов',
			})
		}
	}
}
