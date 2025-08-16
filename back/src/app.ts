import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { authRouter } from './modules/auth/routes/auth.routes'
import { botRouter } from './modules/bot/routes/bot.routes'
import templateRouter from './modules/template/routes/template.routes'
import botInstanceRouter from './modules/bot-instance/routes/bot-instance.routes'
import orderRouter from './modules/order/routes/order.routes'
import productRouter from './modules/product/routes/product.routes'
import messageRouter from './modules/message/routes/message.routes'
import { webhookRouter } from './modules/telegram/routes/webhook.routes'
import { loggerMiddleware } from './core/middlewares/logger.middleware'
import {
	errorHandler,
	notFoundHandler,
} from './core/middlewares/errorHandler.middleware'
import {
	apiRateLimiter,
	authRateLimiter,
	webhookRateLimiter,
} from './core/middlewares/rateLimiter.middleware'
import { seedCategories } from './modules/template/categories/categories'

const app = express()

app.use(
	cors({
		origin: process.env.FRONTEND_URL || 'http://localhost:3000',
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization'],
	})
)
app.use(
	helmet({
		crossOriginResourcePolicy: { policy: 'cross-origin' },
	})
)
app.use(express.json())

// Логирование
app.use(loggerMiddleware)

// Rate limiting
app.use('/api/auth', authRateLimiter)
app.use('/api/webhook', webhookRateLimiter)
app.use('/api', apiRateLimiter)

//Routes
app.use('/api/auth', authRouter)
app.use('/api/bot', botRouter)
app.use('/api/templates', templateRouter)
app.use('/api/bot-instance', botInstanceRouter)
app.use('/api/orders', orderRouter)
app.use('/api/products', productRouter)
app.use('/api/messages', messageRouter)
app.use('/api/webhook', webhookRouter)
app.use(
	'/uploads',
	express.static('uploads', {
		setHeaders: (res, path) => {
			res.set('Cross-Origin-Resource-Policy', 'cross-origin')
			res.set('Access-Control-Allow-Origin', '*')
		},
	})
)

// Обработка ошибок (должна быть последней)
app.use(notFoundHandler)
app.use(errorHandler)

seedCategories().then(res => console.log(res))

export { app }
