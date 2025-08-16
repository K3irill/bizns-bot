import { PrismaClient } from '@prisma/client'
import {
	CreateTemplateDto,
	UpdateTemplateDto,
	TemplateFilters,
} from '../dto/template.dto'

export class TemplateService {
	private prisma: PrismaClient

	constructor() {
		this.prisma = new PrismaClient()
	}

	async getAllCategories() {
		return await this.prisma.category.findMany({
			where: { isActive: true },
			orderBy: { name: 'asc' },
		})
	}

	async getCategoryBySlug(slug: string) {
		return await this.prisma.category.findUnique({
			where: { slug },
		})
	}

	async getAllTemplates(filters: TemplateFilters = {}) {
		// const where: any = {}

		// if (filters.isActive !== undefined) {
		// 	where.isActive = filters.isActive
		// }

		return await this.prisma.template.findMany({
			orderBy: { createdAt: 'desc' },
		})
	}

	async getTemplateById(id: string) {
		const template = await this.prisma.template.findUnique({
			where: { id },
		})

		if (!template) {
			throw new Error('Шаблон не найден')
		}

		return template
	}

	async createTemplate(templateData: CreateTemplateDto) {
		return await this.prisma.template.create({
			data: templateData,
		})
	}

	async updateTemplate(id: string, templateData: UpdateTemplateDto) {
		await this.getTemplateById(id)

		return await this.prisma.template.update({
			where: { id },
			data: templateData,
		})
	}

	async deleteTemplate(id: string) {
		await this.getTemplateById(id)

		// Проверяем, не используется ли шаблон
		const botsUsingTemplate = await this.prisma.bot.findMany({
			where: { templateId: id },
		})

		if (botsUsingTemplate.length > 0) {
			throw new Error('Нельзя удалить шаблон, который используется ботами')
		}

		await this.prisma.template.delete({
			where: { id },
		})
	}

	async activateTemplate(templateId: string, userId: string) {
		// Проверяем существование шаблона
		const template = await this.getTemplateById(templateId)

		// Проверяем существование пользователя
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
		})

		if (!user) {
			throw new Error('Пользователь не найден')
		}

		// Создаем бота на основе шаблона
		const bot = await this.prisma.bot.create({
			data: {
				name: `${template.name} Bot`,
				token: '', // Пользователь должен будет ввести токен позже
				templateId: templateId,
				userId: userId,
				isActive: false,
			},
		})

		return {
			bot,
			template,
			message:
				'Шаблон успешно активирован. Теперь создайте бота в BotFather и введите токен.',
		}
	}

	async getTemplatesByCategory(category: string) {
		return await this.prisma.template.findMany({
			where: {
				categoryId: category,
				isActive: true,
			},
			orderBy: { price: 'asc' },
		})
	}

	async getPopularTemplates(limit: number = 6) {
		// Получаем шаблоны, которые чаще всего используются
		const popularTemplates = await this.prisma.template.findMany({
			where: { isActive: true },
			include: {
				_count: {
					select: { bots: true },
				},
			},
			orderBy: {
				bots: {
					_count: 'desc',
				},
			},
			take: limit,
		})

		return popularTemplates
	}
}
