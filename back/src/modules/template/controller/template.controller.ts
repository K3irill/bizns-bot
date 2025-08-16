import { Request, Response } from 'express'
import { TemplateService } from '../service/template.service'
import { CreateTemplateDto, UpdateTemplateDto } from '../dto/template.dto'

export class TemplateController {
	constructor(private templateService: TemplateService) {}

	async getAllCategories(req: Request, res: Response) {
		try {
			const template = await this.templateService.getAllCategories()
			res.status(200).json({
				success: true,
				data: template,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}
	async getCategoryBySlug(req: Request, res: Response) {
		try {
			const { slug } = req.query

			const template = await this.templateService.getCategoryBySlug(slug)
			res.status(200).json({
				success: true,
				data: template,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async getAllTemplates(req: Request, res: Response) {
		try {
			const { category, isActive } = req.query
			const filters = {
				category: category as string,
				isActive: isActive === 'true',
			}

			const templates = await this.templateService.getAllTemplates(filters)
			res.status(200).json({
				success: true,
				data: templates,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async getTemplateById(req: Request, res: Response) {
		try {
			const { id } = req.params
			const template = await this.templateService.getTemplateById(id)
			res.status(200).json({
				success: true,
				data: template,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async createTemplate(req: Request, res: Response) {
		try {
			const templateData: CreateTemplateDto = req.body
			const template = await this.templateService.createTemplate(templateData)
			res.status(201).json({
				success: true,
				data: template,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async updateTemplate(req: Request, res: Response) {
		try {
			const { id } = req.params
			const templateData: UpdateTemplateDto = req.body
			const template = await this.templateService.updateTemplate(
				id,
				templateData
			)
			res.status(200).json({
				success: true,
				data: template,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async deleteTemplate(req: Request, res: Response) {
		try {
			const { id } = req.params
			await this.templateService.deleteTemplate(id)
			res.status(200).json({
				success: true,
				message: 'Шаблон успешно удален',
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}

	async activateTemplate(req: Request, res: Response) {
		try {
			const { id } = req.params
			const { userId } = req.body
			const result = await this.templateService.activateTemplate(id, userId)
			res.status(200).json({
				success: true,
				data: result,
			})
		} catch (error) {
			if (error instanceof Error) {
				res.status(400).json({
					success: false,
					message: error.message,
				})
			} else {
				res.status(500).json({
					success: false,
					message: 'Внутренняя ошибка сервера',
				})
			}
		}
	}
}
