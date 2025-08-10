//Auth ----------------|
export interface AuthDto {
	id: bigint
	first_name?: string
	last_name?: string
	username?: string
	photo_url?: string
	auth_date: number
	hash: string
}

export interface AuthResponseDto {
	telegramId: bigint | string
	username: string | null
	token: string
	firstName: string
	lastName: string
	photoUrl: string
}
