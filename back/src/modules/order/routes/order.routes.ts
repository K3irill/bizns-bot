import { Router } from 'express'
import { OrderController } from '../controller/order.controller'
import { OrderService } from '../service/order.service'
import { authMiddleware } from '../../auth/middleware/auth.middleware'

const router = Router()
const orderService = new OrderService()
const orderController = new OrderController(orderService)

// Все маршруты требуют авторизации
router.use(authMiddleware)

// Получить все заказы пользователя
router.get('/', orderController.getUserOrders.bind(orderController))

// Получить заказы конкретного бота
router.get('/bot/:botId', orderController.getBotOrders.bind(orderController))

// Получить заказ по ID
router.get('/:id', orderController.getOrderById.bind(orderController))

// Создать новый заказ (из Telegram)
router.post('/', orderController.createOrder.bind(orderController))

// Обновить статус заказа
router.put(
	'/:id/status',
	orderController.updateOrderStatus.bind(orderController)
)

// Получить статистику заказов
router.get(
	'/bot/:botId/stats',
	orderController.getOrderStats.bind(orderController)
)

// Экспорт заказов в CSV
router.get(
	'/bot/:botId/export',
	orderController.exportOrders.bind(orderController)
)

export default router
