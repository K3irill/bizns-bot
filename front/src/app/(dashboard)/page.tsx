'use client'

import React from 'react'
import {
	DashboardContainer,
	DashboardHeader,
	DashboardTitle,
	DashboardSubtitle,
	StatsGrid,
	StatCard,
	StatIcon,
	StatValue,
	StatLabel,
	QuickActions,
	ActionCard,
	ActionIcon,
	ActionTitle,
	ActionDescription,
	RecentBots,
	BotCard,
	BotStatus,
	BotName,
	BotLastUpdate,
} from './dashboard.styled'

const DashboardPage: React.FC = () => {
	// Моковые данные
	const stats = [
		{ icon: '🤖', value: '3', label: 'Активных ботов' },
		{ icon: '👥', value: '1,247', label: 'Пользователей' },
		{ icon: '💬', value: '5,892', label: 'Сообщений' },
		{ icon: '💰', value: '₽12,450', label: 'Доход' },
	]

	const quickActions = [
		{
			icon: '🚀',
			title: 'Создать бота',
			description: 'Выберите шаблон и создайте нового бота',
			href: '/dashboard/templates',
		},
		{
			icon: '⚙️',
			title: 'Настроить бота',
			description: 'Редактируйте существующих ботов',
			href: '/dashboard/bots',
		},
		{
			icon: '📊',
			title: 'Статистика',
			description: 'Просмотрите аналитику и отчеты',
			href: '/dashboard/analytics',
		},
	]

	const recentBots = [
		{
			name: 'Магазин обуви',
			status: 'active',
			lastUpdate: '2 часа назад',
		},
		{
			name: 'Парикмахерская',
			status: 'inactive',
			lastUpdate: '1 день назад',
		},
		{
			name: 'Поддержка клиентов',
			status: 'active',
			lastUpdate: '3 часа назад',
		},
	]

	return (
		<DashboardContainer>
			<DashboardHeader>
				<div>
					<DashboardTitle>Добро пожаловать! 👋</DashboardTitle>
					<DashboardSubtitle>
						Управляйте своими Telegram ботами и отслеживайте статистику
					</DashboardSubtitle>
				</div>
			</DashboardHeader>

			<StatsGrid>
				{stats.map((stat, index) => (
					<StatCard key={index}>
						<StatIcon>{stat.icon}</StatIcon>
						<div>
							<StatValue>{stat.value}</StatValue>
							<StatLabel>{stat.label}</StatLabel>
						</div>
					</StatCard>
				))}
			</StatsGrid>

			<QuickActions>
				<h2>Быстрые действия</h2>
				<div className='actions-grid'>
					{quickActions.map((action, index) => (
						<ActionCard key={index} href={action.href}>
							<ActionIcon>{action.icon}</ActionIcon>
							<div>
								<ActionTitle>{action.title}</ActionTitle>
								<ActionDescription>{action.description}</ActionDescription>
							</div>
						</ActionCard>
					))}
				</div>
			</QuickActions>

			<RecentBots>
				<h2>Последние боты</h2>
				<div className='bots-grid'>
					{recentBots.map((bot, index) => (
						<BotCard key={index}>
							<div>
								<BotName>{bot.name}</BotName>
								<BotLastUpdate>Обновлен {bot.lastUpdate}</BotLastUpdate>
							</div>
							<BotStatus $isActive={bot.status === 'active'}>
								{bot.status === 'active' ? '✅ Активен' : '❌ Неактивен'}
							</BotStatus>
						</BotCard>
					))}
				</div>
			</RecentBots>
		</DashboardContainer>
	)
}

export default DashboardPage
