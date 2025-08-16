import { Router } from 'express'
import { TemplateController } from '../controller/template.controller'
import { TemplateService } from '../service/template.service'

const router = Router()
const templateService = new TemplateService()
const templateController = new TemplateController(templateService)

// Получить все категории
router.get(
	'/category-list',
	templateController.getAllCategories.bind(templateController)
)

// Получить все шаблоны с фильтрами
router.get('/', templateController.getAllTemplates.bind(templateController))

// Получить популярные шаблоны
router.get('/popular', async (req, res) => {
	try {
		const limit = parseInt(req.query.limit as string) || 6
		const templates = await templateService.getPopularTemplates(limit)
		res.status(200).json({
			success: true,
			data: templates,
		})
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Внутренняя ошибка сервера',
		})
	}
})

// Получить шаблоны по категории
router.get('/category/:category', async (req, res) => {
	try {
		const { category } = req.params
		const templates = await templateService.getTemplatesByCategory(category)
		res.status(200).json({
			success: true,
			data: templates,
		})
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Внутренняя ошибка сервера',
		})
	}
})

// Получить шаблон по ID
router.get('/:id', templateController.getTemplateById.bind(templateController))

// Создать новый шаблон (только для админов)
router.post('/', templateController.createTemplate.bind(templateController))

// Обновить шаблон (только для админов)
router.put('/:id', templateController.updateTemplate.bind(templateController))

// Удалить шаблон (только для админов)
router.delete(
	'/:id',
	templateController.deleteTemplate.bind(templateController)
)

// Активировать шаблон для пользователя
router.post(
	'/:id/activate',
	templateController.activateTemplate.bind(templateController)
)

export default router
