import { Router } from 'express'
import { BotInstanceController } from '../controller/bot-instance.controller'
import { BotInstanceService } from '../service/bot-instance.service'
import { authMiddleware } from '../../auth/middleware/auth.middleware'

const router = Router()
const botInstanceService = new BotInstanceService()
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

export default router
