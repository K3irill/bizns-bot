import { Bot } from '@prisma/client'

export interface BotDto extends Partial<Bot> {
	name: string
	userId: string
	templateId: string
	isActive?: boolean
	config?: any // Добавляем обязательное поле config
}

export interface UpdateBotDto extends Partial<BotDto> {}
export interface ConnectBotDto {
	token: string
	webhookUrl?: string
}

export interface BotStatsDto {
	totalUsers: number
	totalMessages: number
	totalOrders: number
	revenue: number
	lastActivity: Date
}
export interface UpdateBotDto {
	name?: string
	token?: string
	isActive?: boolean
	config?: Record<string, any>
}

export interface ConnectBotDto {
	token: string
	webhookUrl?: string
}

export interface BotConfigDto {
	greeting?: string
	menu?: string[]
	products?: ProductConfigDto[]
	settings?: Record<string, any>
}

export interface ProductConfigDto {
	name: string
	description?: string
	price: number
	imageUrl?: string
	category?: string
	isActive?: boolean
}

export interface BotStatsDto {
	totalUsers: number
	totalMessages: number
	totalOrders: number
	revenue: number
	lastActivity: Date
}

export interface GetBotDto {
	id: string
	name: string
	token: string
	templateId: string
	userId: string
}

export interface BotResponseDto {}
