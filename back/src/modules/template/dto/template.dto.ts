export interface CreateTemplateDto {
	name: string
	description: string
	categoryId: 'shop' | 'booking' | 'support' | 'survey' | 'newsletter'
	price: number
	isActive?: boolean
	features?: string[]
	configSchema?: Record<string, any>
}

export interface UpdateTemplateDto {
	name?: string
	description?: string
	category?: 'shop' | 'booking' | 'support' | 'survey' | 'newsletter'
	price?: number
	isActive?: boolean
	features?: string[]
	configSchema?: Record<string, any>
}

export interface TemplateFilters {
	category?: string
	isActive?: boolean
	priceRange?: {
		min?: number
		max?: number
	}
}
