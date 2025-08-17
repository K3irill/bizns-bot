'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useAppSelector, useAppDispatch } from '@/hooks'
import { closeModal } from '@/store/slices/appSlice/appSlice'
import { useDeleteBotMutation } from '@/store/services/bot/bot.service'

import { useNotification } from '@/hooks/useNotification'
import { IDeleteBotRequest } from '@/types/bot/IBot'

import { Button, ButtonGroup, Form } from './styled'
import { Modal } from '../Modal/Modal'
import { RootState } from '@/store/store'

export const DeleteBotModal: React.FC = () => {
	const formRef = useRef<HTMLFormElement | null>(null)
	const { modalsParams } = useAppSelector((state: RootState) => state.app)
	const deleteBotParams = modalsParams.deleteBot
	const dispatch = useAppDispatch()
	const [conBotId, setConBotId] = useState(deleteBotParams?.botId)
	const { showSuccess, showError } = useNotification()
	const { user } = useAppSelector(state => state.user)
	const isOpen = useAppSelector(state => state.app.modals.deleteBot)

	const [formData, setFormData] = useState<IDeleteBotRequest>({
		id: deleteBotParams?.botId || '',
		userId: String(user?.telegramId),
	})

	const [deleteBot, { isLoading: isDeleting }] = useDeleteBotMutation(conBotId)

	useEffect(() => {
		setConBotId(deleteBotParams?.botId)
		setFormData(prev => ({
			...prev,
			['id']: String(deleteBotParams?.botId),
		}))

		return () => {
			setConBotId(null)
		}
	}, [deleteBotParams, deleteBotParams?.botId])

	const handleClose = () => {
		dispatch(closeModal('deleteBot'))
		setFormData({
			id: '',
			userId: '',
		})
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		if (!formData.id || !formData.userId) {
			setFormData(prev => ({
				...prev,
				['userId']: String(user?.telegramId),
				['id']: String(deleteBotParams?.botId),
			}))
		}

		try {
			await deleteBot(formData).unwrap()
			showSuccess('Бот успешно удален!')
			handleClose()
		} catch (error) {
			showError(error?.data?.message || 'Ошибка при удалении бота')
		}
	}

	const onHandleSubmit = (e: React.FormEvent) => {
		const userConfirmed = confirm(
			`Вы уверены что хотите удалить бота "${deleteBotParams.botName}" без возможности восстановления?`
		)

		if (userConfirmed) {
			handleSubmit(e)
		}
	}

	if (!isOpen) return null

	return (
		<Modal
			title={`Подтвердите удаление бота: <span style=" color: #ff0000">${deleteBotParams.botName}</span>`}
			modalType='deleteBot'
			handleClose={handleClose}
			type={'danger'}
		>
			<Form ref={formRef} onSubmit={handleSubmit}>
				<ButtonGroup>
					<Button type='button' $variant='secondary' onClick={handleClose}>
						Отмена
					</Button>
					<Button
						onClick={onHandleSubmit}
						type='button'
						$variant='danger'
						disabled={isDeleting}
					>
						{isDeleting ? 'Удаление...' : 'Удалить бота'}
					</Button>
				</ButtonGroup>
			</Form>
		</Modal>
	)
}
