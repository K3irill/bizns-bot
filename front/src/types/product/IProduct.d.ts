export interface IProduct {
	id: string
	botId: string
	name: string
	description?: string
	price: number
	imageUrl?: string
	category?: string
	stock?: number
	isActive: boolean
	createdAt: Date
	updatedAt: Date
}

export interface ICreateProductRequest {
	name: string
	description?: string
	price: number
	imageUrl?: string
	category?: string
	stock?: number
	isActive?: boolean
}

export interface IUpdateProductRequest {
	name?: string
	description?: string
	price?: number
	imageUrl?: string
	category?: string
	stock?: number
	isActive?: boolean
}

export interface IProductResponse {
	success: boolean
	data: IProduct
	message?: string
}

export interface IProductsResponse {
	success: boolean
	data: IProduct[]
	message?: string
}

export interface IProductStats {
	totalProducts: number
	activeProducts: number
	lowStockProducts: number
	topProducts: Array<{
		id: string
		name: string
		price: number
		_count: {
			orderItems: number
		}
	}>
}
