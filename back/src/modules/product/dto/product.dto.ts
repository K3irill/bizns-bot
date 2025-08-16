export interface CreateProductDto {
	name: string
	description?: string
	price: number
	imageUrl?: string
	category?: string
	stock?: number
	isActive?: boolean
}

export interface UpdateProductDto {
	id?: string
	name?: string
	description?: string
	price?: number
	imageUrl?: string
	category?: string
	stock?: number
	isActive?: boolean
}

export interface ProductFilterDto {
	category?: string
	isActive?: boolean
}

export interface ProductDto {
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

export interface ProductStatsDto {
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

export interface BulkUpdateProductDto {
	products: UpdateProductDto[]
}
