export interface CreateMessageDto {
	type: string // greeting, menu, error, help, about, product_info, order_success, etc.
	content: string
	language?: string
	isActive?: boolean
}

export interface UpdateMessageDto {
	id?: string
	type?: string
	content?: string
	language?: string
	isActive?: boolean
}

export interface MessageFilterDto {
	type?: string
	language?: string
}

export interface MessageDto {
	id: string
	botId: string
	type: string
	content: string
	language: string
	isActive: boolean
	createdAt: Date
	updatedAt: Date
}

export interface BulkUpdateMessageDto {
	messages: UpdateMessageDto[]
}
