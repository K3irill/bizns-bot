export interface IBot {
	id: string
	name: string
	token: string
	username?: string
	isActive: boolean
	isRunning: boolean
	templateId: string
	userId: string
	config: any
	webhookUrl?: string
	lastActivity?: Date
	createdAt: Date
	updatedAt: Date
	template?: ITemplate
	_count?: {
		messages: number
		products: number
		orders: number
	}
}
export interface IDeleteBotRequest {
	id: string
	userId: string
}
export interface IConnectBotRequest {
	id: string
	userId: string
	token: string
}
export interface ICreateBotRequest {
	name: string
	templateId: string
	config?: any
	userId: string
}

export interface IUpdateBotRequest {
	name?: string
	config?: any
}

export interface IConnectBotRequest {
	token: string
	webhookUrl?: string
}

export interface IBotStats {
	totalUsers: number
	totalMessages: number
	totalOrders: number
	revenue: number
	lastActivity: Date
}

export interface IBotConfig {
	greeting: string
	menu: string[]
	products: Array<{
		name: string
		description?: string
		price: number
		imageUrl?: string
		isActive: boolean
	}>
}

export interface IBotResponse {
	success: boolean
	data: IBot
	message?: string
}

export interface IBotsResponse {
	success: boolean
	data: IBot[]
	message?: string
}
