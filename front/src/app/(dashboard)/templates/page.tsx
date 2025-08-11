'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
	TemplatesContainer,
	TemplatesHeader,
	TemplatesTitle,
	TemplatesSubtitle,
	FiltersBar,
	FilterButton,
	TemplatesGrid,
	TemplateCard,
	TemplateImage,
	TemplateContent,
	TemplateTitle,
	TemplateDescription,
	TemplateFeatures,
	TemplateFeature,
	TemplatePrice,
	TemplateActions,
	ActionButton,
	CategoryBadge,
} from './templates.styled'

const TemplatesPage: React.FC = () => {
	const [activeCategory, setActiveCategory] = useState('all')

	const categories = [
		{ id: 'all', name: 'Все', icon: '📋' },
		{ id: 'shop', name: 'Магазины', icon: '🛍️' },
		{ id: 'booking', name: 'Записи', icon: '📅' },
		{ id: 'support', name: 'Поддержка', icon: '💬' },
		{ id: 'survey', name: 'Опросы', icon: '📊' },
	]

	const templates = [
		{
			id: '1',
			name: 'Магазин товаров',
			description:
				'Полнофункциональный магазин с каталогом, корзиной и оплатой',
			category: 'shop',
			price: 0,
			features: [
				'Каталог товаров',
				'Корзина покупок',
				'Онлайн оплата',
				'Уведомления',
			],
			image: '/images/shop-template.jpg',
		},
		{
			id: '2',
			name: 'Записи на услуги',
			description:
				'Система бронирования для салонов красоты, клиник и других услуг',
			category: 'booking',
			price: 0,
			features: [
				'Календарь записи',
				'Выбор специалиста',
				'Подтверждение',
				'Напоминания',
			],
			image: '/images/booking-template.jpg',
		},
		{
			id: '3',
			name: 'Поддержка клиентов',
			description: 'Чат-бот для обработки обращений и тикетов клиентов',
			category: 'support',
			price: 0,
			features: ['Тикеты', 'FAQ', 'Автоответы', 'Передача оператору'],
			image: '/images/support-template.jpg',
		},
		{
			id: '4',
			name: 'Опросы и голосования',
			description: 'Создавайте опросы и собирайте мнения пользователей',
			category: 'survey',
			price: 0,
			features: [
				'Создание опросов',
				'Голосование',
				'Результаты',
				'Экспорт данных',
			],
			image: '/images/survey-template.jpg',
		},
		{
			id: '5',
			name: 'Магазин с доставкой',
			description: 'Магазин с системой доставки и отслеживанием заказов',
			category: 'shop',
			price: 0,
			features: ['Доставка', 'Отслеживание', 'Уведомления', 'Отзывы'],
			image: '/images/delivery-shop-template.jpg',
		},
		{
			id: '6',
			name: 'Запись к врачу',
			description: 'Специализированная система для медицинских учреждений',
			category: 'booking',
			price: 0,
			features: [
				'Выбор врача',
				'Специализации',
				'Медицинская карта',
				'Рецепты',
			],
			image: '/images/doctor-booking-template.jpg',
		},
	]

	const filteredTemplates =
		activeCategory === 'all'
			? templates
			: templates.filter(template => template.category === activeCategory)

	return (
		<TemplatesContainer>
			<TemplatesHeader>
				<div>
					<TemplatesTitle>Каталог шаблонов</TemplatesTitle>
					<TemplatesSubtitle>
						Выберите готовый шаблон для создания своего Telegram бота
					</TemplatesSubtitle>
				</div>
			</TemplatesHeader>

			<FiltersBar>
				{categories.map(category => (
					<FilterButton
						key={category.id}
						$isActive={activeCategory === category.id}
						onClick={() => setActiveCategory(category.id)}
					>
						<span className='icon'>{category.icon}</span>
						<span className='name'>{category.name}</span>
					</FilterButton>
				))}
			</FiltersBar>

			<TemplatesGrid>
				{filteredTemplates.map(template => (
					<TemplateCard key={template.id}>
						<TemplateImage>
							<div className='placeholder'>
								<span className='icon'>
									{template.category === 'shop' && '🛍️'}
									{template.category === 'booking' && '📅'}
									{template.category === 'support' && '💬'}
									{template.category === 'survey' && '📊'}
								</span>
							</div>
							<CategoryBadge $category={template.category}>
								{template.category === 'shop' && 'Магазин'}
								{template.category === 'booking' && 'Записи'}
								{template.category === 'support' && 'Поддержка'}
								{template.category === 'survey' && 'Опросы'}
							</CategoryBadge>
						</TemplateImage>

						<TemplateContent>
							<TemplateTitle>{template.name}</TemplateTitle>
							<TemplateDescription>{template.description}</TemplateDescription>

							<TemplateFeatures>
								{template.features.map((feature, index) => (
									<TemplateFeature key={index}>✓ {feature}</TemplateFeature>
								))}
							</TemplateFeatures>

							<TemplatePrice>
								{template.price === 0 ? 'Бесплатно' : `₽${template.price}`}
							</TemplatePrice>

							<TemplateActions>
								<Link href={`/dashboard/templates/${template.id}`} passHref>
									<ActionButton $variant='primary'>Подробнее</ActionButton>
								</Link>
								<ActionButton $variant='secondary'>Создать бота</ActionButton>
							</TemplateActions>
						</TemplateContent>
					</TemplateCard>
				))}
			</TemplatesGrid>
		</TemplatesContainer>
	)
}

export default TemplatesPage
