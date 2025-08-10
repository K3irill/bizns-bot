import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { authRouter } from './modules/auth/routes/auth.routes'
import { userRouter } from './modules/user/routes/user.routes'

const app = express()

app.use(
	cors({
		origin: process.env.FRONTEND_URL || 'https://c6ad6c37c37c.ngrok-free.app',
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

//Routes
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use(
	'/uploads',
	express.static('uploads', {
		setHeaders: (res, path) => {
			res.set('Cross-Origin-Resource-Policy', 'cross-origin')
			res.set('Access-Control-Allow-Origin', '*')
		},
	})
)

export { app }
