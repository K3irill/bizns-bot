'use client'
import React, { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '@/hooks'
import { closeModal } from '@/store/slices/appSlice/appSlice'
import { useConnectBotMutation } from '@/store/services/bot/bot.service'

import { useNotification } from '@/hooks/useNotification'
import { IConnectBotRequest } from '@/types/bot/IBot'

import {
	Button,
	ButtonGroup,
	Form,
	FormGroup,
	Hint,
	Input,
	Label,
	LoadingSpinner,
} from './styled'
import { Modal } from '../Modal/Modal'
import { RootState } from '@/store/store'

export const ConnectBotModal: React.FC = () => {
	const { modalsParams } = useAppSelector((state: RootState) => state.app)
	const connectBotParams = modalsParams.connectBot
	const dispatch = useAppDispatch()
	const [conBotId, setConBotId] = useState(connectBotParams?.botId)
	const { showSuccess, showError } = useNotification()
	const { user } = useAppSelector(state => state.user)
	const isOpen = useAppSelector(state => state.app.modals.connectBot)

	const [formData, setFormData] = useState<IConnectBotRequest>({
		id: connectBotParams?.botId || '',
		userId: String(user?.telegramId),
		token: '',
	})

	const [connectBot, { isLoading: isConnecting }] =
		useConnectBotMutation(conBotId)

	useEffect(() => {
		setConBotId(connectBotParams?.botId)
		setFormData(prev => ({
			...prev,
			['id']: String(connectBotParams?.botId),
		}))

		return () => {
			setConBotId(null)
		}
	}, [connectBotParams, connectBotParams?.botId])

	const handleClose = () => {
		dispatch(closeModal('connectBot'))
		setFormData({
			id: '',
			userId: '',
			token: '',
		})
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		if (!formData.id || !formData.userId) {
			setFormData(prev => ({
				...prev,
				['userId']: String(user?.telegramId),
				['id']: String(connectBotParams?.botId),
			}))
		}
		console.log(formData)
		if (!formData.token) {
			showError('Пожалуйста, заполните все обязательные поля')
			return
		}

		try {
			await connectBot(formData).unwrap()
			showSuccess('Бот успешно создан!')
			handleClose()
		} catch (error) {
			showError(error?.data?.message || 'Ошибка при подключении бота')
		}
	}

	const handleInputChange = (
		field: keyof IConnectBotRequest,
		value: string
	) => {
		setFormData(prev => ({
			...prev,
			[field]: value,
		}))
	}

	if (!isOpen) return null

	return (
		<Modal
			title={`Подключить токен бота: <span style=" color: #3182ce">${connectBotParams.botName}</span>`}
			modalType='connectBot'
			handleClose={handleClose}
		>
			<Form onSubmit={handleSubmit}>
				<FormGroup>
					<Label htmlFor='name'>Токен Бота</Label>
					<Hint as={'a'} href={'#'}>
						Инструкция как получит bot_token
					</Hint>
					<Input
						id='token'
						type='text'
						value={formData.token}
						onChange={e => handleInputChange('token', e.target.value)}
						placeholder='Введите токен вашего бота'
						required
					/>
				</FormGroup>

				<ButtonGroup>
					<Button type='button' $variant='secondary' onClick={handleClose}>
						Отмена
					</Button>
					<Button type='submit' $variant='primary' disabled={isConnecting}>
						{isConnecting ? 'Подключение...' : 'Подключить бота'}
					</Button>
				</ButtonGroup>
			</Form>
		</Modal>
	)
}
