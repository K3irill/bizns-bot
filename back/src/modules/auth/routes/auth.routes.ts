import { Router } from 'express'
import { AuthController } from '../controller/auth.controller'
import { AuthService } from '../service/auth.service'

const router = Router()
const authService = new AuthService()
const authController = new AuthController(authService)

router.post(
	'/telegram',

	authController.auth.bind(authController)
)

router.post('/refresh', authController.refresh.bind(authController))

export { router as authRouter }
