import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import {
	ITemplate,
	ITemplatesResponse,
	ITemplateResponse,
	IActivateTemplateRequest,
} from '@/types/template/ITemplate'

export const templateApi = createApi({
	reducerPath: 'templateApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['Template'],
	endpoints: builder => ({
		// Получить категории
		getCategories: builder.query<ITemplate[], void>({
			query: () => ({
				url: '/templates/category-list',
				method: 'GET',
			}),
			transformResponse: (response: ITemplatesResponse) => response.data,
			providesTags: ['Template'],
		}),
		// Получить все шаблоны
		getTemplates: builder.query<ITemplate[], void>({
			query: () => ({
				url: '/templates',
				method: 'GET',
			}),
			transformResponse: (response: ITemplatesResponse) => response.data,
			providesTags: ['Template'],
		}),

		// Получить популярные шаблоны
		getPopularTemplates: builder.query<ITemplate[], void>({
			query: () => ({
				url: '/templates/popular',
				method: 'GET',
			}),
			transformResponse: (response: ITemplatesResponse) => response.data,
			providesTags: ['Template'],
		}),

		// Получить шаблоны по категории
		getTemplatesByCategory: builder.query<ITemplate[], string>({
			query: category => ({
				url: `/templates/category/${category}`,
				method: 'GET',
			}),
			transformResponse: (response: ITemplatesResponse) => response.data,
			providesTags: ['Template'],
		}),

		// Получить шаблон по ID
		getTemplateById: builder.query<ITemplate, string>({
			query: id => ({
				url: `/templates/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ITemplateResponse) => response.data,
			providesTags: (result, error, id) => [{ type: 'Template', id }],
		}),

		// Активировать шаблон
		activateTemplate: builder.mutation<ITemplate, IActivateTemplateRequest>({
			query: ({ templateId }) => ({
				url: `/templates/${templateId}/activate`,
				method: 'POST',
			}),
			transformResponse: (response: ITemplateResponse) => response.data,
			invalidatesTags: ['Template'],
		}),

		// Админ: Создать шаблон
		createTemplate: builder.mutation<ITemplate, Partial<ITemplate>>({
			query: templateData => ({
				url: '/templates',
				method: 'POST',
				body: templateData,
			}),
			transformResponse: (response: ITemplateResponse) => response.data,
			invalidatesTags: ['Template'],
		}),

		// Админ: Обновить шаблон
		updateTemplate: builder.mutation<
			ITemplate,
			{ id: string; data: Partial<ITemplate> }
		>({
			query: ({ id, data }) => ({
				url: `/templates/${id}`,
				method: 'PUT',
				body: data,
			}),
			transformResponse: (response: ITemplateResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [
				{ type: 'Template', id },
				'Template',
			],
		}),

		// Админ: Удалить шаблон
		deleteTemplate: builder.mutation<void, string>({
			query: id => ({
				url: `/templates/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['Template'],
		}),
	}),
})

export const {
	useGetCategoriesQuery,
	useGetTemplatesQuery,
	useGetPopularTemplatesQuery,
	useGetTemplatesByCategoryQuery,
	useGetTemplateByIdQuery,
	useActivateTemplateMutation,
	useCreateTemplateMutation,
	useUpdateTemplateMutation,
	useDeleteTemplateMutation,
} = templateApi
