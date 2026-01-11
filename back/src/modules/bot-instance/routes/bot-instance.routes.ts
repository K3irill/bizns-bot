import { Router } from 'express'
import { BotInstanceController } from '../controller/bot-instance.controller'
import { BotInstanceService } from '../service/bot-instance.service'
import { authMiddleware } from '../../auth/middleware/auth.middleware'

import { botInstanceService } from '../service/bot-instance.singleton'

const router = Router()

const botInstanceController = new BotInstanceController(botInstanceService)

// Все маршруты требуют авторизации
router.use(authMiddleware)

// Запустить бота
router.post(
	'/:botId/start',
	botInstanceController.startBot.bind(botInstanceController)
)

// Остановить бота
router.post(
	'/:botId/stop',
	botInstanceController.stopBot.bind(botInstanceController)
)

// Перезапустить бота
router.post(
	'/:botId/restart',
	botInstanceController.restartBot.bind(botInstanceController)
)

// Получить статус бота
router.get(
	'/:botId/status',
	botInstanceController.getBotStatus.bind(botInstanceController)
)

// Получить логи бота
router.get(
	'/:botId/logs',
	botInstanceController.getBotLogs.bind(botInstanceController)
)

router.get(
	'/:id/config',
	botInstanceController.getFullConfig.bind(botInstanceController)
)
router.patch(
	'/:id/config',
	botInstanceController.updateConfigSection.bind(botInstanceController)
)

// Кнопки
router.post('/:id/buttons', (req, res) =>
	botInstanceController.manageButtons(req, res)
)
router.put('/:id/buttons/:buttonId', (req, res) =>
	botInstanceController.manageButtons(req, res)
)
router.delete('/:id/buttons/:buttonId', (req, res) =>
	botInstanceController.manageButtons(req, res)
)

// Товары
router.post('/:id/products', (req, res) =>
	botInstanceController.manageProducts(req, res)
)
router.put('/:id/products/:productId', (req, res) =>
	botInstanceController.manageProducts(req, res)
)
router.delete('/:id/products/:productId', (req, res) =>
	botInstanceController.manageProducts(req, res)
)

export default router
