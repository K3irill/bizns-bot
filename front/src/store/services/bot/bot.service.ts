import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import {
	IBot,
	IBotsResponse,
	IBotResponse,
	ICreateBotRequest,
	IUpdateBotRequest,
	IConnectBotRequest,
	IBotStats,
	IBotConfig,
	IDeleteBotRequest,
} from '@/types/bot/IBot'

export const botApi = createApi({
	reducerPath: 'botApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['Bot', 'BotStats', 'BotConfig'],
	endpoints: builder => ({
		// Получить всех ботов пользователя
		getUserBots: builder.query<IBot[], string>({
			query: id => ({
				url: `/bot/user/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: IBotsResponse) => response.data,
			providesTags: ['Bot'],
		}),

		// Получить бота по ID
		getBotById: builder.query<IBot, string>({
			query: id => ({
				url: `/bot/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: IBotResponse) => response.data,
			providesTags: (result, error, id) => [{ type: 'Bot', id }],
		}),

		// Создать нового бота
		createBot: builder.mutation<IBot, ICreateBotRequest>({
			query: botData => ({
				url: '/bot',
				method: 'POST',
				body: botData,
			}),
			transformResponse: (response: IBotResponse) => response.data,
			invalidatesTags: ['Bot'],
		}),

		// Обновить бота
		updateBot: builder.mutation<IBot, { id: string; data: IUpdateBotRequest }>({
			query: ({ id, data }) => ({
				url: `/bot/${id}`,
				method: 'PUT',
				body: data,
			}),
			transformResponse: (response: IBotResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [{ type: 'Bot', id }, 'Bot'],
		}),

		// Подключить бота через токен
		connectBot: builder.mutation<
			IBot,
			{ id: string; data: IConnectBotRequest }
		>({
			query: ({ id, ...data }) => ({
				url: `/bot/${id}/connect`,
				method: 'POST',
				body: { ...data },
			}),
			transformResponse: (response: IBotResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [{ type: 'Bot', id }, 'Bot'],
		}),

		// Активировать/деактивировать бота
		toggleBotStatus: builder.mutation<IBot, { id: string; isActive: boolean }>({
			query: ({ id, isActive }) => ({
				url: `/bot/${id}/toggle`,
				method: 'PATCH',
				body: { isActive },
			}),
			transformResponse: (response: IBotResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [{ type: 'Bot', id }, 'Bot'],
		}),

		// Удалить бота
		deleteBot: builder.mutation<IBot, { id: string; data: IDeleteBotRequest }>({
			query: ({ id, data }) => ({
				url: `/bot/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['Bot'],
		}),

		// Получить статистику бота
		getBotStats: builder.query<IBotStats, string>({
			query: id => ({
				url: `/bot/${id}/stats`,
				method: 'GET',
			}),
			providesTags: (result, error, id) => [{ type: 'BotStats', id }],
		}),

		// Получить конфигурацию бота
		getBotConfig: builder.query<IBotConfig, string>({
			query: id => ({
				url: `/bot/${id}/config`,
				method: 'GET',
			}),
			providesTags: (result, error, id) => [{ type: 'BotConfig', id }],
		}),

		// Обновить конфигурацию бота
		updateBotConfig: builder.mutation<
			IBotConfig,
			{ id: string; config: IBotConfig }
		>({
			query: ({ id, config }) => ({
				url: `/bot/${id}/config`,
				method: 'PUT',
				body: config,
			}),
			invalidatesTags: (result, error, { id }) => [{ type: 'BotConfig', id }],
		}),
	}),
})

export const {
	useGetUserBotsQuery,
	useGetBotByIdQuery,
	useCreateBotMutation,
	useUpdateBotMutation,
	useConnectBotMutation,
	useToggleBotStatusMutation,
	useDeleteBotMutation,
	useGetBotStatsQuery,
	useGetBotConfigQuery,
	useUpdateBotConfigMutation,
} = botApi
