import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import {
	IBotInstance,
	IBotStatus,
	IBotLogs,
	IBotInstanceResponse,
	IBotStatusResponse,
	IBotLogsResponse,
} from '@/types/botInstance/IBotInstance'

export const botInstanceApi = createApi({
	reducerPath: 'botInstanceApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['BotInstance', 'BotStatus', 'BotLogs', 'BotList'],
	endpoints: builder => ({
		// Запустить бота
		startBot: builder.mutation<IBotInstance, string>({
			query: botId => ({
				url: `/bot-instance/${botId}/start`,
				method: 'POST',
			}),
			transformResponse: (response: IBotInstanceResponse) => response.data,
			invalidatesTags: (result, error, botId) => [
				{ type: 'BotInstance', id: botId },
				{ type: 'BotStatus', id: botId },
				'BotList', // Инвалидируем весь список ботов
			],
			async onQueryStarted(botId, { dispatch, queryFulfilled }) {
				// Оптимистичное обновление
				const patchResult = dispatch(
					botInstanceApi.util.updateQueryData('getBotStatus', botId, draft => {
						Object.assign(draft, { isRunning: true })
					})
				)

				try {
					await queryFulfilled
				} catch {
					patchResult.undo()
				}
			},
		}),

		// Остановить бота
		stopBot: builder.mutation<IBotInstance, string>({
			query: botId => ({
				url: `/bot-instance/${botId}/stop`,
				method: 'POST',
			}),
			transformResponse: (response: IBotInstanceResponse) => response.data,
			invalidatesTags: (result, error, botId) => [
				{ type: 'BotInstance', id: botId },
				{ type: 'BotStatus', id: botId },
				'BotList',
			],
			async onQueryStarted(botId, { dispatch, queryFulfilled }) {
				const patchResult = dispatch(
					botInstanceApi.util.updateQueryData('getBotStatus', botId, draft => {
						Object.assign(draft, { isRunning: false })
					})
				)
				try {
					await queryFulfilled
				} catch {
					patchResult.undo()
				}
			},
		}),

		// Перезапустить бота
		restartBot: builder.mutation<IBotInstance, string>({
			query: botId => ({
				url: `/bot-instance/${botId}/restart`,
				method: 'POST',
			}),
			transformResponse: (response: IBotInstanceResponse) => response.data,
			invalidatesTags: (result, error, botId) => [
				{ type: 'BotInstance', id: botId },
				{ type: 'BotStatus', id: botId },
				'BotList',
			],
		}),

		// Получить статус бота
		getBotStatus: builder.query<IBotStatus, string>({
			query: botId => ({
				url: `/bot-instance/${botId}/status`,
				method: 'GET',
			}),
			transformResponse: (response: IBotStatusResponse) => response.data,
			providesTags: (result, error, botId) => [
				{ type: 'BotStatus', id: botId },
			],
			// Автоматический рефетч при фокусе окна
			refetchOnFocus: true,
			// Автоматический рефетч при восстановлении соединения
			refetchOnReconnect: true,
		}),

		// Получить логи бота
		getBotLogs: builder.query<
			IBotLogs,
			{ botId: string; limit?: number; offset?: number }
		>({
			query: ({ botId, limit = 100, offset = 0 }) => ({
				url: `/bot-instance/${botId}/logs`,
				method: 'GET',
				params: { limit, offset },
			}),
			transformResponse: (response: IBotLogsResponse) => response.data,
			providesTags: (result, error, { botId }) => [
				{ type: 'BotLogs', id: botId },
			],
			// Позволяет последовательно загружать логи
			serializeQueryArgs: ({ queryArgs }) => {
				return queryArgs.botId // Сериализуем только botId для кэширования
			},
			merge: (currentCache, newItems, { arg }) => {
				if (arg.offset && arg.offset > 0) {
					// Объединяем логи при пагинации
					currentCache.logs.push(...newItems.logs)
					return currentCache
				}
				return newItems
			},
			forceRefetch: ({ currentArg, previousArg }) => {
				return currentArg?.offset !== previousArg?.offset
			},
		}),

		// Получить все активные боты (новый эндпоинт)
		getActiveBots: builder.query<IBotInstance[], void>({
			query: () => ({
				url: '/bot-instance/active',
				method: 'GET',
			}),
			providesTags: ['BotList'],
		}),
	}),
})

export const {
	useStartBotMutation,
	useStopBotMutation,
	useRestartBotMutation,
	useGetBotStatusQuery,
	useGetBotLogsQuery,
	useGetActiveBotsQuery,
} = botInstanceApi
