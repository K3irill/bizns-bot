import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import {
	IProduct,
	IProductsResponse,
	IProductResponse,
	ICreateProductRequest,
	IUpdateProductRequest,
	IProductStats,
} from '@/types/product/IProduct'

export const productApi = createApi({
	reducerPath: 'productApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['Product', 'ProductStats'],
	endpoints: builder => ({
		// Получить продукты бота
		getBotProducts: builder.query<IProduct[], string>({
			query: botId => ({
				url: `/products/bot/${botId}`,
				method: 'GET',
			}),
			transformResponse: (response: IProductsResponse) => response.data,
			providesTags: (result, error, botId) => [{ type: 'Product', id: botId }],
		}),

		// Получить продукт по ID
		getProductById: builder.query<IProduct, string>({
			query: id => ({
				url: `/products/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: IProductResponse) => response.data,
			providesTags: (result, error, id) => [{ type: 'Product', id }],
		}),

		// Создать продукт
		createProduct: builder.mutation<
			IProduct,
			{ botId: string; data: ICreateProductRequest }
		>({
			query: ({ botId, data }) => ({
				url: `/products/bot/${botId}`,
				method: 'POST',
				body: data,
			}),
			transformResponse: (response: IProductResponse) => response.data,
			invalidatesTags: (result, error, { botId }) => [
				{ type: 'Product', id: botId },
			],
		}),

		// Обновить продукт
		updateProduct: builder.mutation<
			IProduct,
			{ id: string; data: IUpdateProductRequest }
		>({
			query: ({ id, data }) => ({
				url: `/products/${id}`,
				method: 'PUT',
				body: data,
			}),
			transformResponse: (response: IProductResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [{ type: 'Product', id }],
		}),

		// Удалить продукт
		deleteProduct: builder.mutation<void, string>({
			query: id => ({
				url: `/products/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['Product'],
		}),

		// Активировать/деактивировать продукт
		toggleProductStatus: builder.mutation<IProduct, string>({
			query: id => ({
				url: `/products/${id}/toggle`,
				method: 'PATCH',
			}),
			transformResponse: (response: IProductResponse) => response.data,
			invalidatesTags: (result, error, id) => [{ type: 'Product', id }],
		}),

		// Получить категории продуктов
		getProductCategories: builder.query<string[], string>({
			query: botId => ({
				url: `/products/bot/${botId}/categories`,
				method: 'GET',
			}),
			providesTags: (result, error, botId) => [{ type: 'Product', id: botId }],
		}),

		// Массовое обновление продуктов
		bulkUpdateProducts: builder.mutation<
			void,
			{ botId: string; products: IUpdateProductRequest[] }
		>({
			query: ({ botId, products }) => ({
				url: `/products/bot/${botId}/bulk`,
				method: 'PUT',
				body: { products },
			}),
			invalidatesTags: (result, error, { botId }) => [
				{ type: 'Product', id: botId },
			],
		}),

		// Получить статистику продуктов
		getProductStats: builder.query<IProductStats, string>({
			query: botId => ({
				url: `/products/bot/${botId}/stats`,
				method: 'GET',
			}),
			providesTags: (result, error, botId) => [
				{ type: 'ProductStats', id: botId },
			],
		}),
	}),
})

export const {
	useGetBotProductsQuery,
	useGetProductByIdQuery,
	useCreateProductMutation,
	useUpdateProductMutation,
	useDeleteProductMutation,
	useToggleProductStatusMutation,
	useGetProductCategoriesQuery,
	useBulkUpdateProductsMutation,
	useGetProductStatsQuery,
} = productApi
