export interface IBotInstance {
	id: string
	token: string
	isRunning: boolean
	startTime?: Date
	messageCount: number
	errorCount: number
}

export interface IBotStatus {
	bot: {
		id: string
		name: string
		isActive: boolean
		isRunning: boolean
		lastActivity?: Date
		webhookUrl?: string
	}
	instance: IBotInstance | null
	isOnline: boolean
}

export interface IBotLog {
	id: string
	level: 'info' | 'warn' | 'error'
	message: string
	timestamp: Date
	metadata?: any
}

export interface IBotLogs {
	logs: IBotLog[]
	total: number
	limit: number
	offset: number
}

export interface IBotInstanceResponse {
	success: boolean
	data: IBotInstance
	message?: string
}

export interface IBotStatusResponse {
	success: boolean
	data: IBotStatus
	message?: string
}

export interface IBotLogsResponse {
	success: boolean
	data: IBotLogs
	message?: string
}
