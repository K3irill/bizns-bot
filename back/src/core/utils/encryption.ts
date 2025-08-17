// src/core/utils/encryption.ts
import crypto from 'crypto'

export class EncryptionService {
	private static readonly ALGORITHM = 'aes-256-cbc'
	private static readonly KEY = crypto.scryptSync(
		process.env.ENCRYPTION_KEY || 'default-secret',
		'salt',
		32
	)
	private static readonly IV = crypto.randomBytes(16)
	private static readonly ENCRYPTED_PREFIX = 'enc:'

	static isEncrypted(data: string): boolean {
		return data.startsWith(this.ENCRYPTED_PREFIX)
	}

	static encrypt(text: string): string {
		const cipher = crypto.createCipheriv(this.ALGORITHM, this.KEY, this.IV)
		let encrypted = cipher.update(text, 'utf8', 'hex')
		encrypted += cipher.final('hex')
		return `${this.ENCRYPTED_PREFIX}${encrypted}`
	}

	static decrypt(data: string): string {
		if (!this.isEncrypted(data)) {
			return data // Return as-is if not encrypted
		}

		const encryptedText = data.slice(this.ENCRYPTED_PREFIX.length)
		const decipher = crypto.createDecipheriv(this.ALGORITHM, this.KEY, this.IV)
		let decrypted = decipher.update(encryptedText, 'hex', 'utf8')
		decrypted += decipher.final('utf8')
		return decrypted
	}
}
