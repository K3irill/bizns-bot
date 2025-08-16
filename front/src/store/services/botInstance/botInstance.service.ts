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
	tagTypes: ['BotInstance', 'BotStatus', 'BotLogs'],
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
			],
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
			],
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
		}),
	}),
})

export const {
	useStartBotMutation,
	useStopBotMutation,
	useRestartBotMutation,
	useGetBotStatusQuery,
	useGetBotLogsQuery,
} = botInstanceApi
