import { BotInstanceService } from './bot-instance.service'

export const botInstanceService = new BotInstanceService()
botInstanceService.initializeActiveBots()
