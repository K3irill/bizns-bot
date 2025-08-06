export interface IUserImage {
	alt: string
	src: string
	width: number
	height: number
}
export interface IUser {
	name: string | null
	email: string | null
}

export type IUserLogin = Pick<IUser, email | phone> & { password: string }

export type IUserRegister = Pick<IUser, 'name' | 'email' | 'username'> & {
	password: string
}

export type IUserRegisterResponse = {
	success: string
	data: {
		id: number
		email: string
		name: string
		username: string
	}
}

export type IUserLoginResponse = {
	success: string
	data: {
		id: number
		email: string
		name: string
		token: string
		username: string
	}
}
