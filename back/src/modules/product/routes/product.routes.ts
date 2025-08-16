import { Router } from 'express'
import { ProductController } from '../controller/product.controller'
import { ProductService } from '../service/product.service'
import { authMiddleware } from '../../auth/middleware/auth.middleware'

const router = Router()
const productService = new ProductService()
const productController = new ProductController(productService)

// Все маршруты требуют авторизации
router.use(authMiddleware)

// Получить все продукты бота
router.get(
	'/bot/:botId',
	productController.getBotProducts.bind(productController)
)

// Получить продукт по ID
router.get('/:id', productController.getProductById.bind(productController))

// Создать новый продукт
router.post(
	'/bot/:botId',
	productController.createProduct.bind(productController)
)

// Обновить продукт
router.put('/:id', productController.updateProduct.bind(productController))

// Удалить продукт
router.delete('/:id', productController.deleteProduct.bind(productController))

// Активировать/деактивировать продукт
router.patch(
	'/:id/toggle',
	productController.toggleProductStatus.bind(productController)
)

// Получить категории продуктов
router.get(
	'/bot/:botId/categories',
	productController.getProductCategories.bind(productController)
)

// Массовое обновление продуктов
router.put(
	'/bot/:botId/bulk',
	productController.bulkUpdateProducts.bind(productController)
)

export default router
