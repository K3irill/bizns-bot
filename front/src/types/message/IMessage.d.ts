export interface IMessage {
	id: string
	botId: string
	type: string // greeting, menu, error, help, about
	content: string
	language: string
	isActive: boolean
	createdAt: Date
	updatedAt: Date
}

export interface ICreateMessageRequest {
	type: string
	content: string
	language?: string
	isActive?: boolean
}

export interface IUpdateMessageRequest {
	type?: string
	content?: string
	language?: string
	isActive?: boolean
}

export interface IMessageResponse {
	success: boolean
	data: IMessage
	message?: string
}

export interface IMessagesResponse {
	success: boolean
	data: IMessage[]
	message?: string
}

export interface IBulkUpdateMessageRequest {
	messages: IUpdateMessageRequest[]
}
