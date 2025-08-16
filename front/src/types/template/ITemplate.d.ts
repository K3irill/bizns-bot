export interface ITemplate {
	id: string
	name: string
	description: string
	category: string // shop, booking, support, survey, leadgen
	icon: string
	categoryText: string
	price: number
	isActive: boolean
	features: any
	config: any
	createdAt: Date
	userId?: string
	User?: any
}

export interface ITemplateResponse {
	success: boolean
	data: ITemplate
	message?: string
}

export interface ITemplatesResponse {
	success: boolean
	data: ITemplate[]
	message?: string
}

export interface IActivateTemplateRequest {
	templateId: string
}
