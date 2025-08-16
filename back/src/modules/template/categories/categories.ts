import { PrismaClient } from '@prisma/client'

let prisma = new PrismaClient()
const seedCategories = async () => {
	const defaultCategories = [
		{
			id: 'shop',
			name: 'Магазины',
			slug: 'shop',
			icon: '🛍️',
			description:
				'Готовые решения для интернет-магазинов с корзиной и оплатой',
		},
		{
			id: 'booking',
			name: 'Записи и брони',
			slug: 'booking',
			icon: '📅',
			description:
				'Шаблоны для записи на услуги, бронирования столиков и мероприятий',
		},
		{
			id: 'support',
			name: 'Поддержка',
			slug: 'support',
			icon: '💬',
			description: 'Боты для службы поддержки и обратной связи',
		},
		{
			id: 'education',
			name: 'Образование',
			slug: 'education',
			icon: '🎓',
			description: 'Обучающие боты, тесты и курсы',
		},
		{
			id: 'entertainment',
			name: 'Развлечения',
			slug: 'entertainment',
			icon: '🎮',
			description: 'Игры, викторины и развлекательные боты',
		},
		{
			id: 'news',
			name: 'Новости и контент',
			slug: 'news',
			icon: '📰',
			description: 'Боты для публикации новостей и контент-рассылок',
		},
		{
			id: 'services',
			name: 'Сервисные боты',
			slug: 'services',
			icon: '🛠️',
			description: 'Утилитарные боты для бизнес-процессов',
		},
	]

	await prisma.category.createMany({
		data: defaultCategories,
		skipDuplicates: true,
	})

	console.log('Успешно создано 7 категорий шаблонов')
}

export { seedCategories }
