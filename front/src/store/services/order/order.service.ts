import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import {
	IOrder,
	IOrdersResponse,
	IOrderResponse,
	ICreateOrderRequest,
	IUpdateOrderRequest,
	IOrderStats,
} from '@/types/order/IOrder'

export const orderApi = createApi({
	reducerPath: 'orderApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['Order', 'OrderStats'],
	endpoints: builder => ({
		// Получить заказы пользователя
		getUserOrders: builder.query<IOrder[], void>({
			query: () => ({
				url: '/orders',
				method: 'GET',
			}),
			transformResponse: (response: IOrdersResponse) => response.data,
			providesTags: ['Order'],
		}),

		// Получить заказы конкретного бота
		getBotOrders: builder.query<IOrder[], string>({
			query: botId => ({
				url: `/orders/bot/${botId}`,
				method: 'GET',
			}),
			transformResponse: (response: IOrdersResponse) => response.data,
			providesTags: (result, error, botId) => [{ type: 'Order', id: botId }],
		}),

		// Получить заказ по ID
		getOrderById: builder.query<IOrder, string>({
			query: id => ({
				url: `/orders/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: IOrderResponse) => response.data,
			providesTags: (result, error, id) => [{ type: 'Order', id }],
		}),

		// Создать заказ (из Telegram)
		createOrder: builder.mutation<IOrder, ICreateOrderRequest>({
			query: orderData => ({
				url: '/orders',
				method: 'POST',
				body: orderData,
			}),
			transformResponse: (response: IOrderResponse) => response.data,
			invalidatesTags: ['Order'],
		}),

		// Обновить статус заказа
		updateOrderStatus: builder.mutation<
			IOrder,
			{ id: string; data: IUpdateOrderRequest }
		>({
			query: ({ id, data }) => ({
				url: `/orders/${id}/status`,
				method: 'PUT',
				body: data,
			}),
			transformResponse: (response: IOrderResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [
				{ type: 'Order', id },
				'Order',
			],
		}),

		// Удалить заказ
		deleteOrder: builder.mutation<void, string>({
			query: id => ({
				url: `/orders/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['Order'],
		}),

		// Получить статистику заказов
		getOrderStats: builder.query<IOrderStats, void>({
			query: () => ({
				url: '/orders/stats',
				method: 'GET',
			}),
			providesTags: ['OrderStats'],
		}),

		// Получить статистику заказов бота
		getBotOrderStats: builder.query<IOrderStats, string>({
			query: botId => ({
				url: `/orders/bot/${botId}/stats`,
				method: 'GET',
			}),
			providesTags: (result, error, botId) => [
				{ type: 'OrderStats', id: botId },
			],
		}),

		// Экспорт заказов в CSV
		exportOrders: builder.mutation<
			Blob,
			{ botId?: string; format?: 'csv' | 'excel' }
		>({
			query: ({ botId, format = 'csv' }) => ({
				url: botId ? `/orders/bot/${botId}/export` : '/orders/export',
				method: 'GET',
				params: { format },
				responseHandler: response => response.blob(),
			}),
		}),
	}),
})

export const {
	useGetUserOrdersQuery,
	useGetBotOrdersQuery,
	useGetOrderByIdQuery,
	useCreateOrderMutation,
	useUpdateOrderStatusMutation,
	useDeleteOrderMutation,
	useGetOrderStatsQuery,
	useGetBotOrderStatsQuery,
	useExportOrdersMutation,
} = orderApi
