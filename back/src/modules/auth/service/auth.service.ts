import { PrismaClient } from '@prisma/client'
import { AuthDto, AuthResponseDto } from '../dto/auth.dto'

import * as jwt from 'jsonwebtoken'

export class AuthService {
	private prisma: PrismaClient

	constructor() {
		this.prisma = new PrismaClient()
	}

	async auth(dto: AuthDto): Promise<AuthResponseDto> {
		if (!process.env.JWT_SECRET) {
			throw new Error('JWT_SECRET is not configured')
		}

		let user = await this.prisma.user.findFirst({
			where: { telegramId: String(dto.id) },
		})

		if (!user) {
			user = await this.prisma.user.create({
				data: {
					telegramId: String(dto.id),
					firstName: dto.first_name || null,
					lastName: dto.last_name || null,
					username: dto.username || null,
					photoUrl: dto.photo_url || null,
				},
			})
		}

		const token = jwt.sign(
			{ id: user.id, username: user.username },
			process.env.JWT_SECRET,
			{ expiresIn: '24h' }
		)

		return {
			telegramId: user.telegramId.toString(),
			username: (user.username as string) || null,
			token,
			firstName: user.username as string,
			lastName: user.lastName as string,
			photoUrl: user.photoUrl as string,
		}
	}

	async refresh(token: string): Promise<AuthResponseDto> {
		if (!process.env.JWT_SECRET) {
			throw new Error('JWT_SECRET is not configured')
		}

		try {
			const decoded = jwt.verify(token, process.env.JWT_SECRET) as {
				id: number
				username: string
			}

			const user = await this.prisma.user.findUnique({
				where: { id: String(decoded.id) },
			})

			if (!user) {
				throw new Error('User not found')
			}

			const newToken = jwt.sign(
				{ id: user.id, username: user.username },
				process.env.JWT_SECRET,
				{ expiresIn: '24h' }
			)

			return {
				telegramId: user.telegramId.toString(),
				username: user.username as string,
				token: newToken,
				firstName: user.username as string,
				lastName: user.lastName as string,
				photoUrl: user.photoUrl as string,
			}
		} catch (error) {
			throw new Error('Invalid token')
		}
	}
}
