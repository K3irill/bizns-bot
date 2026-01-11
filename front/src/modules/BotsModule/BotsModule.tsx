'use client'

import React, { useEffect } from 'react'

import { useGetUserBotsQuery } from '@/store/services/bot/bot.service'
import { useAppSelector, useAppDispatch } from '@/hooks'
import {
	setSearchQuery,
	setSelectedBotId,
	openModal,
} from '@/store/slices/appSlice/appSlice'
import { useNotification } from '@/hooks'
import {
	BotsContainer,
	BotsHeader,
	BotsTitle,
	BotsSubtitle,
	CreateBotButton,
	BotsTable,
	TableHeader,
	TableRow,
	TableCell,
	StatusBadge,
	ActionButton,
	EmptyState,
	EmptyIcon,
	EmptyTitle,
	EmptyDescription,
	SearchBar,
	LoadingSpinner,
	ErrorMessage,
} from './bots.styled'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { useRouter } from 'next/navigation'
import {
	useStartBotMutation,
	useStopBotMutation,
} from '@/store/services/botInstance/botInstance.service'

const BotsModule: React.FC = ({ templateId }) => {
	const dispatch = useAppDispatch()
	const { user } = useSelector((state: RootState) => state.user)
	const { showError, showSuccess } = useNotification()
	const router = useRouter()
	// Получаем данные из Redux
	const searchQuery = useAppSelector(state => state.app.searchQuery)
	const selectedBotId = useAppSelector(state => state.app.selectedBotId)

	const [startBot, { data: startData, isLoading: isStarting }] =
		useStartBotMutation()
	const [stopBot, { data: stopData, isLoading: isStopping }] =
		useStopBotMutation()
	// Получаем ботов через RTK Query
	const {
		data: bots = [],
		isLoading,
		error,
		refetch,
	} = useGetUserBotsQuery(user?.telegramId)

	// Фильтрация ботов
	const filteredBots = bots.filter(bot =>
		bot.name.toLowerCase().includes(searchQuery.toLowerCase())
	)

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(setSearchQuery(e.target.value))
	}

	useEffect(() => {
		if (templateId) {
			dispatch(
				openModal({
					modalName: 'createBot',
					params: {
						templateId: templateId,
					},
				})
			)
		}
	}, [templateId])

	const handleCreateBot = () => {
		dispatch(openModal({ modalName: 'createBot' }))
	}

	const handleEditBot = (botId: string) => {
		router.push(`bots/${botId}`)
		// dispatch(setSelectedBotId(botId))
		// dispatch(openModal({ modalName: 'editBot' }))
	}

	const handleConnectBot = (botName: string, botId: string) => {
		dispatch(
			openModal({
				modalName: 'connectBot',
				params: {
					botId,
					botName,
				},
			})
		)
	}

	const handleStartBot = async (botId: string) => {
		try {
			await startBot(botId).unwrap()
			showSuccess('Бот успешно запущен')
		} catch (err) {
			showError('Ошибка при запуске бота')
			console.error(err)
		}
	}

	const handleStopBot = async (botId: string) => {
		try {
			await stopBot(botId).unwrap()
			showSuccess('Бот остановлен')
		} catch (err) {
			showError('Ошибка при остановке бота')
			console.error(err)
		}
	}

	const handleDeleteBot = (botName: string, botId: string) => {
		dispatch(
			openModal({
				modalName: 'deleteBot',
				params: {
					botId,
					botName,
				},
			})
		)
	}

	const getStatusColor = (isActive: boolean, isRunning: boolean) => {
		if (isActive && isRunning) return 'green'
		if (isActive && !isRunning) return 'yellow'
		return 'red'
	}

	const getStatusText = (isActive: boolean, isRunning: boolean) => {
		if (isActive && isRunning) return '<p>✅</p> <p>Активен</p>'
		if (isActive && !isRunning) return '<p>🟡</p> <p>Остановлен</p>'
		return '<p>❌</p> <p>Неактивен</p>'
	}

	const formatDate = (date: Date) => {
		const now = new Date()
		const diff = now.getTime() - new Date(date).getTime()
		const hours = Math.floor(diff / (1000 * 60 * 60))
		const days = Math.floor(hours / 24)

		if (days > 0) return `${days} дн. назад`
		if (hours > 0) return `${hours} ч. назад`
		return 'Только что'
	}

	if (isLoading) {
		return (
			<BotsContainer>
				<LoadingSpinner>Загрузка ботов...</LoadingSpinner>
			</BotsContainer>
		)
	}

	if (error) {
		return (
			<BotsContainer>
				<ErrorMessage>
					Ошибка загрузки ботов. Попробуйте обновить страницу.
				</ErrorMessage>
			</BotsContainer>
		)
	}

	return (
		<BotsContainer>
			<BotsHeader>
				<div>
					<BotsTitle>Мои боты</BotsTitle>
					<BotsSubtitle>
						Управляйте своими Telegram ботами и отслеживайте их активность
					</BotsSubtitle>
				</div>
				<CreateBotButton onClick={handleCreateBot}>
					+ Создать бота
				</CreateBotButton>
			</BotsHeader>

			<SearchBar>
				<input
					type='text'
					placeholder='Поиск по названию бота...'
					value={searchQuery}
					onChange={handleSearchChange}
				/>
			</SearchBar>

			{filteredBots.length > 0 ? (
				<BotsTable>
					<TableHeader>
						<TableCell>Название</TableCell>
						<TableCell>Шаблон</TableCell>
						<TableCell>Статус</TableCell>
						<TableCell>Сообщения</TableCell>
						<TableCell>Продукты</TableCell>
						<TableCell>Заказы</TableCell>
						<TableCell>Последние изменения</TableCell>
						<TableCell>Действия</TableCell>
					</TableHeader>
					{filteredBots.map(bot => (
						<TableRow key={bot.id}>
							<TableCell>
								<div>
									<div className='bot-name'>{bot.name}</div>
									{bot.username && (
										<div className='bot-username'>@{bot.username}</div>
									)}
								</div>
							</TableCell>
							<TableCell>{bot.template?.name || 'Неизвестно'}</TableCell>
							<TableCell>
								<StatusBadge
									$status={getStatusColor(bot.isActive, bot.isRunning)}
									dangerouslySetInnerHTML={{
										__html: getStatusText(bot.isActive, bot.isRunning),
									}}
								/>
							</TableCell>
							<TableCell>{bot._count?.messages || 0}</TableCell>
							<TableCell>{bot._count?.products || 0}</TableCell>
							<TableCell>{bot._count?.orders || 0}</TableCell>
							<TableCell>
								{bot.lastActivity ? formatDate(bot.lastActivity) : 'Нет данных'}
							</TableCell>
							<TableCell>
								<div className='actions'>
									<ActionButton
										$variant='primary'
										onClick={() => handleEditBot(bot.id)}
									>
										Редактировать
									</ActionButton>
									{!bot.isActive && (
										<ActionButton
											$variant='purple'
											onClick={() => handleConnectBot(bot.name, bot.id)}
										>
											Подключить
										</ActionButton>
									)}
									{bot.isActive && !bot.isRunning && (
										<ActionButton
											$variant='secondary'
											onClick={() => handleStartBot(bot.id)}
										>
											Запустить
										</ActionButton>
									)}
									{bot.isActive && bot.isRunning && (
										<ActionButton
											$variant='yellow'
											onClick={() => handleStopBot(bot.id)}
										>
											Остановить
										</ActionButton>
									)}
									<ActionButton
										$variant='danger'
										onClick={() => handleDeleteBot(bot.name, bot.id)}
									>
										Удалить
									</ActionButton>
								</div>
							</TableCell>
						</TableRow>
					))}
				</BotsTable>
			) : (
				<EmptyState>
					<EmptyIcon>🤖</EmptyIcon>
					<EmptyTitle>
						{searchQuery ? 'Боты не найдены' : 'У вас пока нет ботов'}
					</EmptyTitle>
					<EmptyDescription>
						{searchQuery
							? 'Попробуйте изменить поисковый запрос'
							: 'Создайте своего первого бота, выбрав подходящий шаблон'}
					</EmptyDescription>
					{!searchQuery && (
						<CreateBotButton onClick={handleCreateBot}>
							Создать первого бота
						</CreateBotButton>
					)}
				</EmptyState>
			)}
		</BotsContainer>
	)
}

export default BotsModule
