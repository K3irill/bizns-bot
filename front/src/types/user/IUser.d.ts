export interface IUser {
	telegramId: string
	username: string | null
	firstName: string
	lastName: string
	photoUrl: string
}

export interface IUserRequest {
	id: number | string
	auth_date: number
	first_name: string
	last_name?: string | null
	username?: string | null
	hash: string
	photo_url?: string | null
}

export interface IUserResponse {
	success: boolean
	data: {
		telegramId: string
		username: string | null
		token: string
		firstName: string
		lastName: string
		photoUrl: string
	}
	message?: string
	error?: string
}
