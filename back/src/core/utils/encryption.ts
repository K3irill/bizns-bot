import crypto from 'crypto'

const ENCRYPTION_KEY =
	process.env.ENCRYPTION_KEY || 'your-32-character-secret-key-here'
const ALGORITHM = 'aes-256-cbc'

export class EncryptionService {
	// Шифровать токен
	static encrypt(text: string): string {
		const iv = crypto.randomBytes(16)
		const cipher = crypto.createCipher(ALGORITHM, ENCRYPTION_KEY)
		let encrypted = cipher.update(text, 'utf8', 'hex')
		encrypted += cipher.final('hex')
		return iv.toString('hex') + ':' + encrypted
	}

	// Расшифровать токен
	static decrypt(encryptedText: string): string {
		const textParts = encryptedText.split(':')
		const iv = Buffer.from(textParts.shift()!, 'hex')
		const encryptedData = textParts.join(':')
		const decipher = crypto.createDecipher(ALGORITHM, ENCRYPTION_KEY)
		let decrypted = decipher.update(encryptedData, 'hex', 'utf8')
		decrypted += decipher.final('utf8')
		return decrypted
	}

	// Проверить, зашифрован ли текст
	static isEncrypted(text: string): boolean {
		return text.includes(':') && text.length > 32
	}
}
