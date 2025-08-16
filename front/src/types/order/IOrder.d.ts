export interface IOrder {
	id: string
	botId: string
	userId: string
	username?: string
	status: string // pending, confirmed, completed, cancelled
	total: number
	currency: string
	notes?: string
	createdAt: Date
	updatedAt: Date
	items: IOrderItem[]
	bot?: {
		id: string
		name: string
	}
}

export interface IOrderItem {
	id: string
	orderId: string
	productId: string
	quantity: number
	price: number
	product?: {
		id: string
		name: string
		description?: string
		price: number
		imageUrl?: string
	}
}

export interface ICreateOrderRequest {
	botId: string
	userId: string
	username?: string
	items: Array<{
		productId: string
		quantity: number
		price: number
	}>
	total: number
	notes?: string
}

export interface IUpdateOrderRequest {
	status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
	notes?: string
}

export interface IOrderResponse {
	success: boolean
	data: IOrder
	message?: string
}

export interface IOrdersResponse {
	success: boolean
	data: IOrder[]
	message?: string
}

export interface IOrderStats {
	totalOrders: number
	pendingOrders: number
	completedOrders: number
	cancelledOrders: number
	totalRevenue: number
	monthlyRevenue: number
	recentOrders: IOrder[]
}
