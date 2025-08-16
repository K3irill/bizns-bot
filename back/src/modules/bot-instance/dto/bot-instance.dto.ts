export interface StartBotDto {
	botId: string
}

export interface StopBotDto {
	botId: string
}

export interface RestartBotDto {
	botId: string
}

export interface BotStatusDto {
	bot: {
		id: string
		name: string
		isActive: boolean
		isRunning: boolean
		lastActivity?: Date
		webhookUrl?: string
	}
	instance: {
		id: string
		token: string
		isRunning: boolean
		startTime?: Date
		messageCount: number
		errorCount: number
	} | null
	isOnline: boolean
}

export interface BotLogsDto {
	logs: Array<{
		id: string
		level: 'info' | 'warn' | 'error'
		message: string
		timestamp: Date
		metadata?: any
	}>
	total: number
	limit: number
	offset: number
}

export interface BotInstanceDto {
	id: string
	token: string
	isRunning: boolean
	startTime?: Date
	messageCount: number
	errorCount: number
}
