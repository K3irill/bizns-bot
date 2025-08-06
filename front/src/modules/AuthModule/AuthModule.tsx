'use client'

import React, { useEffect } from 'react'

declare global {
	interface Window {
		Telegram: any
		onTelegramAuth: (user: any) => void
	}
}

const AuthModule: React.FC = () => {
	// Функция, вызываемая Telegram виджетом при авторизации
	const onTelegramAuth = async (user: any) => {
		try {
			const response = await fetch('http://localhost:3333/api/auth/telegram', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(user),
			})

			const result = await response.json()

			if (result.success) {
				localStorage.setItem('token', result.data.token)
				alert(`Добро пожаловать, ${result.data.username || 'пользователь'}!`)
				// Тут можно сделать редирект или обновить состояние
			} else {
				alert(result.message || result.error || 'Ошибка авторизации')
			}
		} catch (err) {
			console.error('Ошибка авторизации:', err)
			alert('Ошибка авторизации. Попробуйте позже.')
		}
	}

	useEffect(() => {
		// Привязываем функцию к глобальному объекту window, чтобы Telegram виджет мог её вызвать
		window.onTelegramAuth = onTelegramAuth

		// Создаем и добавляем скрипт Telegram Login Widget
		const script = document.createElement('script')
		script.src = 'https://telegram.org/js/telegram-widget.js?22'
		script.async = true
		script.setAttribute('data-telegram-login', 'BiznezBot_bot') // имя твоего бота
		script.setAttribute('data-size', 'large')
		script.setAttribute('data-onauth', 'onTelegramAuth(user)')
		script.setAttribute('data-request-access', 'write')

		const container = document.getElementById('telegram-login-container')
		if (container) {
			container.innerHTML = ''
			container.appendChild(script)
		}

		// Очистка при размонтировании
		return () => {
			if (container) container.innerHTML = ''
			delete window.onTelegramAuth
		}
	}, [])

	return <div id='telegram-login-container'></div>
}

export default AuthModule
