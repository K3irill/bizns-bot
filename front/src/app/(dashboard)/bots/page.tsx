'use client'

import React, { useState } from 'react'
import Link from 'next/link'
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
} from './bots.styled'

const BotsPage: React.FC = () => {
	const [searchTerm, setSearchTerm] = useState('')

	// Моковые данные
	const bots = [
		{
			id: '1',
			name: 'Магазин обуви',
			status: 'active',
			users: 1247,
			messages: 5892,
			lastUpdate: '2 часа назад',
			template: 'Магазин',
		},
		{
			id: '2',
			name: 'Парикмахерская "Стиль"',
			status: 'inactive',
			users: 0,
			messages: 0,
			lastUpdate: '1 день назад',
			template: 'Записи на услуги',
		},
		{
			id: '3',
			name: 'Поддержка клиентов',
			status: 'active',
			users: 856,
			messages: 3241,
			lastUpdate: '3 часа назад',
			template: 'Поддержка',
		},
	]

	const filteredBots = bots.filter(bot =>
		bot.name.toLowerCase().includes(searchTerm.toLowerCase())
	)

	const getStatusColor = (status: string) => {
		return status === 'active' ? 'green' : 'red'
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
				<Link href='/dashboard/templates' passHref>
					<CreateBotButton>+ Создать бота</CreateBotButton>
				</Link>
			</BotsHeader>

			<SearchBar>
				<input
					type='text'
					placeholder='Поиск по названию бота...'
					value={searchTerm}
					onChange={e => setSearchTerm(e.target.value)}
				/>
			</SearchBar>

			{filteredBots.length > 0 ? (
				<BotsTable>
					<TableHeader>
						<TableCell>Название</TableCell>
						<TableCell>Шаблон</TableCell>
						<TableCell>Статус</TableCell>
						<TableCell>Пользователи</TableCell>
						<TableCell>Сообщения</TableCell>
						<TableCell>Последние изменения</TableCell>
						<TableCell>Действия</TableCell>
					</TableHeader>
					{filteredBots.map(bot => (
						<TableRow key={bot.id}>
							<TableCell>
								<div>
									<div className='bot-name'>{bot.name}</div>
								</div>
							</TableCell>
							<TableCell>{bot.template}</TableCell>
							<TableCell>
								<StatusBadge $status={getStatusColor(bot.status)}>
									{bot.status === 'active' ? '✅ Активен' : '❌ Неактивен'}
								</StatusBadge>
							</TableCell>
							<TableCell>{bot.users.toLocaleString()}</TableCell>
							<TableCell>{bot.messages.toLocaleString()}</TableCell>
							<TableCell>{bot.lastUpdate}</TableCell>
							<TableCell>
								<div className='actions'>
									<Link href={`/dashboard/bot-editor/${bot.id}`} passHref>
										<ActionButton $variant='primary'>
											Редактировать
										</ActionButton>
									</Link>
									{bot.status === 'inactive' && (
										<ActionButton $variant='secondary'>Подключить</ActionButton>
									)}
								</div>
							</TableCell>
						</TableRow>
					))}
				</BotsTable>
			) : (
				<EmptyState>
					<EmptyIcon>🤖</EmptyIcon>
					<EmptyTitle>У вас пока нет ботов</EmptyTitle>
					<EmptyDescription>
						Создайте своего первого бота, выбрав подходящий шаблон
					</EmptyDescription>
					<Link href='/dashboard/templates' passHref>
						<CreateBotButton>Создать первого бота</CreateBotButton>
					</Link>
				</EmptyState>
			)}
		</BotsContainer>
	)
}

export default BotsPage
