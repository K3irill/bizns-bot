import express, { Request, Response } from 'express'
import crypto from 'crypto'
const BOT_TOKEN =
	process.env.BOT_TOKEN || '8259472575:AAHyAapq0hjajoRft-ez7jOjz4fJjHeKA_w'

export function checkTelegramAuth(data: any): boolean {
	if (!BOT_TOKEN) throw new Error('🤖🛑BOT_TOKEN is missing! ' + BOT_TOKEN)
	console.log(data)
	const { hash, ...rest } = data
	const secret = crypto.createHash('sha256').update(BOT_TOKEN).digest()
	const checkString = Object.keys(rest)
		.sort()
		.map(key => `${key}=${rest[key]}`)
		.join('\n')

	const hmac = crypto
		.createHmac('sha256', secret)
		.update(checkString)
		.digest('hex')

	return hmac === hash
}
