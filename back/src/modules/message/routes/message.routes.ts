import { Router } from 'express'
import { MessageController } from '../controller/message.controller'
import { MessageService } from '../service/message.service'
import { authMiddleware } from '../../auth/middleware/auth.middleware'

const router = Router()
const messageService = new MessageService()
const messageController = new MessageController(messageService)

// Все маршруты требуют авторизации
router.use(authMiddleware)

// Получить все сообщения бота
router.get(
	'/bot/:botId',
	messageController.getBotMessages.bind(messageController)
)

// Получить сообщение по ID
router.get('/:id', messageController.getMessageById.bind(messageController))

// Создать новое сообщение
router.post(
	'/bot/:botId',
	messageController.createMessage.bind(messageController)
)

// Обновить сообщение
router.put('/:id', messageController.updateMessage.bind(messageController))

// Удалить сообщение
router.delete('/:id', messageController.deleteMessage.bind(messageController))

// Активировать/деактивировать сообщение
router.patch(
	'/:id/toggle',
	messageController.toggleMessageStatus.bind(messageController)
)

// Получить типы сообщений
router.get(
	'/bot/:botId/types',
	messageController.getMessageTypes.bind(messageController)
)

// Массовое обновление сообщений
router.put(
	'/bot/:botId/bulk',
	messageController.bulkUpdateMessages.bind(messageController)
)

export default router
