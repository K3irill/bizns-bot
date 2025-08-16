'use client'
import React, { useState, useEffect } from 'react'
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
import { useAppDispatch, useAppSelector, useNotification } from '@/hooks'
import { RootState } from '@/store/store'
import {
	useGetTemplatesQuery,
	useGetCategoriesQuery,
	useGetTemplatesByCategoryQuery,
} from '@/store/services/template/template.service'

const TemplatesModule: React.FC = () => {
	const [activeCategory, setActiveCategory] = useState('all')
	const dispatch = useAppDispatch()
	const { showError } = useNotification()

	// Запрос категорий с бэкенда
	const {
		data: categories = [],
		isLoading: isCategoriesLoading,
		error: categoriesError,
	} = useGetCategoriesQuery()

	// Запрос всех шаблонов
	const {
		data: allTemplates = [],
		isLoading: isTemplatesLoading,
		error: templatesError,
	} = useGetTemplatesQuery()

	// Запрос шаблонов по категории (будет использоваться при выборе категории)
	const {
		data: categorizedTemplates = [],
		isLoading: isCategoryLoading,
		error: categoryError,
		refetch: refetchByCategory,
	} = useGetTemplatesByCategoryQuery(
		activeCategory === 'all' ? null : activeCategory
	)

	// Обработка ошибок
	useEffect(() => {
		if (categoriesError) showError('Ошибка загрузки категорий')
		if (templatesError) showError('Ошибка загрузки шаблонов')
		if (categoryError) showError('Ошибка фильтрации шаблонов')
	}, [categoriesError, templatesError, categoryError, showError])

	// Выбираем какие данные показывать в зависимости от активной категории
	const templatesToShow =
		activeCategory === 'all' ? allTemplates : categorizedTemplates

	const selectCategory = (id: string) => {
		setActiveCategory(id)
		if (id !== 'all') {
			// При изменении категории (кроме 'all') делаем запрос на сервер
			refetchByCategory()
		}
	}

	// Добавляем "Все" к категориям с бэкенда
	const allCategories = [
		{ id: 'all', name: 'Все', icon: '📋' },
		...categories.map(cat => ({
			id: cat.id,
			name: cat.name,
			icon: cat.icon || '📄',
		})),
	]
	console.log(templatesToShow)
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
				{allCategories.map(category => (
					<FilterButton
						key={category.id}
						$isActive={activeCategory === category.id}
						onClick={() => selectCategory(category.id)}
						disabled={isCategoryLoading && activeCategory !== category.id}
					>
						<span className='icon'>{category.icon}</span>
						<span className='name'>{category.name}</span>
					</FilterButton>
				))}
			</FiltersBar>

			{isTemplatesLoading || (activeCategory !== 'all' && isCategoryLoading) ? (
				<div>Загрузка шаблонов...</div>
			) : (
				<TemplatesGrid>
					{templatesToShow.map(template => (
						<TemplateCard key={template.id}>
							<TemplateImage category={template.category}>
								<div className='placeholder'>
									<span className='icon'>{template.icon || '📄'}</span>
								</div>
								<CategoryBadge $category={template.category}>
									{template.categoryText || template.category}
								</CategoryBadge>
							</TemplateImage>

							<TemplateContent>
								<TemplateTitle>{template.name}</TemplateTitle>
								<TemplateDescription>
									{template.description}
								</TemplateDescription>

								{template.price !== undefined && (
									<TemplatePrice>
										{template.price === 0 ? 'Бесплатно' : `₽${template.price}`}
									</TemplatePrice>
								)}

								<TemplateActions>
									<Link href={`/templates/${template.id}`} passHref>
										<ActionButton $variant='primary'>Подробнее</ActionButton>
									</Link>
									<Link
										href={`/bots?create-templateId=${template.id}`}
										passHref
									>
										<ActionButton $variant='secondary'>
											Создать бота
										</ActionButton>
									</Link>
								</TemplateActions>
							</TemplateContent>
						</TemplateCard>
					))}
				</TemplatesGrid>
			)}
		</TemplatesContainer>
	)
}

export default TemplatesModule
