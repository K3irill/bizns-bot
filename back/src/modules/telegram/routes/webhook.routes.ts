import { Router } from 'express'
import { WebhookController } from '../controller/webhook.controller'
import { WebhookService } from '../service/webhook.service'

const router = Router()
const webhookService = new WebhookService()
const webhookController = new WebhookController(webhookService)

// Обработка webhook для всех ботов
router.post('/', webhookController.handleWebhook.bind(webhookController))

// Обработка webhook для конкретного бота
router.post(
	'/:botId',
	webhookController.handleBotWebhook.bind(webhookController)
)

export { router as webhookRouter }
