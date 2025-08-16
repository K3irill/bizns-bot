'use client'
import React, { useState, useEffect, useRef } from 'react'
import { useAppSelector, useAppDispatch } from '@/hooks'
import { closeModal } from '@/store/slices/appSlice/appSlice'
import { useCreateBotMutation } from '@/store/services/bot/bot.service'
import { useGetTemplatesQuery } from '@/store/services/template/template.service'
import { useNotification } from '@/hooks/useNotification'
import { ICreateBotRequest } from '@/types/bot/IBot'
import { RootState } from '@/store/store'

import {
	Button,
	ButtonGroup,
	CloseButton,
	Form,
	FormGroup,
	Hint,
	Input,
	Label,
	LoadingSpinner,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	ModalTitle,
	Select,
} from './styled'

export const CreateBotModal: React.FC = () => {
	const selectRef = useRef<HTMLSelectElement | null>(null)
	const dispatch = useAppDispatch()
	const { showSuccess, showError } = useNotification()
	const { user } = useAppSelector(state => state.user)
	const isOpen = useAppSelector(state => state.app.modals.createBot)
	const { modalsParams } = useAppSelector((state: RootState) => state.app)
	const createBotParams = modalsParams.createBot

	const [formData, setFormData] = useState<ICreateBotRequest>({
		name: '',
		templateId: createBotParams?.templateId || '',
		config: {},
		userId: String(user?.telegramId),
		token: '',
	})

	useEffect(() => {
		if (createBotParams?.templateId) {
			setFormData(prev => ({
				...prev,
				templateId: createBotParams.templateId,
			}))
		}
	}, [createBotParams?.templateId])

	useEffect(() => {
		console.log(selectRef?.current)
		if (selectRef && selectRef?.current) {
			selectRef?.current.focus()
		}
	}, [createBotParams?.templateId, selectRef])

	const { data: templates = [], isLoading: templatesLoading } =
		useGetTemplatesQuery()

	const [createBot, { isLoading: isCreating }] = useCreateBotMutation()

	const handleClose = () => {
		dispatch(closeModal('createBot'))
		setFormData({
			name: '',
			templateId: '',
			config: {},
			userId: '',
			token: '',
		})
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		if (!formData.name || !formData.templateId) {
			showError('Пожалуйста, заполните все обязательные поля')
			return
		}

		try {
			await createBot(formData).unwrap()
			showSuccess('Бот успешно создан!')
			handleClose()
		} catch (error) {
			showError(error?.data?.message || 'Ошибка при создании бота')
		}
	}

	const handleInputChange = (field: keyof ICreateBotRequest, value: string) => {
		setFormData(prev => ({
			...prev,
			[field]: value,
		}))
	}

	if (!isOpen) return null

	return (
		<ModalOverlay onClick={handleClose}>
			<ModalContent onClick={e => e.stopPropagation()}>
				<ModalHeader>
					<ModalTitle>Создать нового бота</ModalTitle>
					<CloseButton onClick={handleClose}>×</CloseButton>
				</ModalHeader>

				<Form onSubmit={handleSubmit}>
					<FormGroup>
						<Label htmlFor='name'>Название бота *</Label>
						<Input
							id='name'
							type='text'
							value={formData.name}
							onChange={e => handleInputChange('name', e.target.value)}
							placeholder='Введите название бота'
							required
						/>
					</FormGroup>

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

					<FormGroup>
						<Label htmlFor='template'>Шаблон *</Label>
						{templatesLoading ? (
							<LoadingSpinner>Загрузка шаблонов...</LoadingSpinner>
						) : (
							<Select
								ref={selectRef}
								id='template'
								value={formData.templateId}
								onChange={e => handleInputChange('templateId', e.target.value)}
								required
								style={{ color: 'black' }}
							>
								<option style={{ color: 'black' }} value=''>
									Выберите шаблон
								</option>
								{templates.map(template => (
									<option
										style={{ color: 'black' }}
										key={template.id}
										value={template.id}
									>
										{template.name} - {template.description}
									</option>
								))}
							</Select>
						)}
					</FormGroup>

					<ButtonGroup>
						<Button type='button' $variant='secondary' onClick={handleClose}>
							Отмена
						</Button>
						<Button
							type='submit'
							$variant='primary'
							disabled={isCreating || templatesLoading}
						>
							{isCreating ? 'Создание...' : 'Создать бота'}
						</Button>
					</ButtonGroup>
				</Form>
			</ModalContent>
		</ModalOverlay>
	)
}
