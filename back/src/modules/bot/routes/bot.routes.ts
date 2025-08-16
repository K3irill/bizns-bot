import { Router } from 'express'
import { BotController } from '../controller/bot.controller'
import { BotService } from '../service/bot.service'

const router = Router()
const botService = new BotService()
const botController = new BotController(botService)

// Получить бота по критериям (query params)
router.get('/', botController.getBot.bind(botController))

// Создать нового бота
router.post('/', botController.createBot.bind(botController))

// Получить всех ботов пользователя
router.get('/user/:userId', botController.getUserBots.bind(botController))

// Получить бота по ID
router.get('/:id', botController.getBotById.bind(botController))

// Обновить бота
router.put('/:id', botController.updateBot.bind(botController))

// Подключить бота через токен
router.post('/:id/connect', botController.connectBot.bind(botController))

// Активировать/деактивировать бота
router.patch('/:id/status', botController.toggleBotStatus.bind(botController))

// Удалить бота
router.delete('/:id', botController.deleteBot.bind(botController))

// Получить статистику бота
router.get('/:id/stats', botController.getBotStats.bind(botController))

export { router as botRouter }
// {
// 	"name": "test bot",
// 	"token": "8259472575:AAHyAapq0hjajoRft-ez7jOjz4fJjHeKA_w",
// 	"isActive": false,
// 	"templateId": "1",
// 	"userId": "112223359"}
