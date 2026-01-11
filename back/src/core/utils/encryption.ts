// encryption.ts

import crypto from 'crypto'

export class EncryptionService {
	private static readonly ALGORITHM = 'aes-256-cbc'
	private static readonly KEY = crypto.scryptSync(
		process.env.ENCRYPTION_KEY || 'default-secret',
		'salt',
		32
	)
	private static readonly ENCRYPTED_PREFIX = 'enc:'

	static isEncrypted(data: string): boolean {
		return data.startsWith(this.ENCRYPTED_PREFIX)
	}

	static encrypt(text: string): string {
		const iv = crypto.randomBytes(16) // каждый раз новый IV
		const cipher = crypto.createCipheriv(this.ALGORITHM, this.KEY, iv)

		let encrypted = cipher.update(text, 'utf8', 'hex')
		encrypted += cipher.final('hex')

		// склеиваем IV + зашифрованный текст (оба в hex)
		const result = iv.toString('hex') + ':' + encrypted
		return `${this.ENCRYPTED_PREFIX}${result}`
	}

	static decrypt(data: string): string {
		if (!this.isEncrypted(data)) return data

		const encryptedText = data.slice(this.ENCRYPTED_PREFIX.length)
		const [ivHex, encrypted] = encryptedText.split(':')
		const iv = Buffer.from(ivHex, 'hex')

		const decipher = crypto.createDecipheriv(this.ALGORITHM, this.KEY, iv)

		let decrypted = decipher.update(encrypted, 'hex', 'utf8')
		decrypted += decipher.final('utf8')
		return decrypted
	}
}
