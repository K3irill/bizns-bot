export interface CreateOrderDto {
	botId: string
	userId: string // Telegram user ID
	username?: string // Telegram username
	items: OrderItemDto[]
	total: number
	notes?: string
}

export interface OrderItemDto {
	productId: string
	quantity: number
	price: number
}

export interface UpdateOrderDto {
	status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
	notes?: string
}

export interface OrderFilterDto {
	status?: string
	botId?: string
	startDate?: string
	endDate?: string
}

export interface OrderStatsDto {
	totalOrders: number
	pendingOrders: number
	completedOrders: number
	cancelledOrders: number
	totalRevenue: number
	monthlyRevenue: number
	recentOrders: any[]
}

export interface OrderDto {
	id: string
	botId: string
	userId: string
	username?: string
	status: string
	total: number
	currency: string
	notes?: string
	createdAt: Date
	updatedAt: Date
	items: OrderItemDto[]
}

export interface OrderWithDetailsDto extends OrderDto {
	bot: {
		id: string
		name: string
	}
	items: Array<{
		id: string
		quantity: number
		price: number
		product: {
			id: string
			name: string
			description?: string
			price: number
			imageUrl?: string
		}
	}>
}
