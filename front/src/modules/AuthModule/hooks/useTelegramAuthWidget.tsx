import { IUserRequest } from '@/types/user/IUser'
import { useEffect } from 'react'
import { useTelegramAuthMutation } from '@/store/services/auth/auth.service'

import Cookies from 'js-cookie'
import { setUser } from '@/store/slices/userSlice/userSlice'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/navigation'

declare global {
	interface Window {
		onTelegramAuth?: (user: IUserRequest) => void
	}
}

const useTelegramAuth = () => {
	const [telegramAuth, { isLoading, error }] = useTelegramAuthMutation()
	const dispatch = useDispatch()
	const router = useRouter()
	const onTelegramAuth = async (user: IUserRequest) => {
		try {
			const result = await telegramAuth({ user }).unwrap()

			if (result.success && result.data.token) {
				const { token, ...userData } = result.data

				Cookies.set('token', token)
				localStorage.setItem('token', token)
				localStorage.setItem('user', JSON.stringify(userData))

				dispatch(setUser(userData))

				router.push('/patterns')
			} else {
				alert(result.message || result.error || 'Ошибка авторизации')
			}
		} catch (err) {
			console.error('Ошибка авторизации:', err)
			alert('Ошибка авторизации. Попробуйте позже.')
		}
	}

	useEffect(() => {
		window.onTelegramAuth = onTelegramAuth

		const script = document.createElement('script')
		script.src = 'https://telegram.org/js/telegram-widget.js?22'
		script.async = true
		script.setAttribute('data-telegram-login', 'BiznezBot_bot')
		script.setAttribute('data-size', 'large')
		script.setAttribute('data-onauth', 'onTelegramAuth(user)')
		script.setAttribute('data-request-access', 'write')

		const container = document.getElementById('telegram-login-container')
		if (container) {
			container.innerHTML = ''
			container.appendChild(script)
		}

		return () => {
			if (container) container.innerHTML = ''
			window.onTelegramAuth = undefined
		}
	}, [])

	return { isLoading, error }
}

export default useTelegramAuth
