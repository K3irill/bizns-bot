import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import {
	IMessage,
	IMessagesResponse,
	IMessageResponse,
	ICreateMessageRequest,
	IUpdateMessageRequest,
	IBulkUpdateMessageRequest,
} from '@/types/message/IMessage'

export const messageApi = createApi({
	reducerPath: 'messageApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['Message'],
	endpoints: builder => ({
		// Получить сообщения бота
		getBotMessages: builder.query<IMessage[], string>({
			query: botId => ({
				url: `/messages/bot/${botId}`,
				method: 'GET',
			}),
			transformResponse: (response: IMessagesResponse) => response.data,
			providesTags: (result, error, botId) => [{ type: 'Message', id: botId }],
		}),

		// Получить сообщение по ID
		getMessageById: builder.query<IMessage, string>({
			query: id => ({
				url: `/messages/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: IMessageResponse) => response.data,
			providesTags: (result, error, id) => [{ type: 'Message', id }],
		}),

		// Создать сообщение
		createMessage: builder.mutation<
			IMessage,
			{ botId: string; data: ICreateMessageRequest }
		>({
			query: ({ botId, data }) => ({
				url: `/messages/bot/${botId}`,
				method: 'POST',
				body: data,
			}),
			transformResponse: (response: IMessageResponse) => response.data,
			invalidatesTags: (result, error, { botId }) => [
				{ type: 'Message', id: botId },
			],
		}),

		// Обновить сообщение
		updateMessage: builder.mutation<
			IMessage,
			{ id: string; data: IUpdateMessageRequest }
		>({
			query: ({ id, data }) => ({
				url: `/messages/${id}`,
				method: 'PUT',
				body: data,
			}),
			transformResponse: (response: IMessageResponse) => response.data,
			invalidatesTags: (result, error, { id }) => [{ type: 'Message', id }],
		}),

		// Удалить сообщение
		deleteMessage: builder.mutation<void, string>({
			query: id => ({
				url: `/messages/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['Message'],
		}),

		// Активировать/деактивировать сообщение
		toggleMessageStatus: builder.mutation<IMessage, string>({
			query: id => ({
				url: `/messages/${id}/toggle`,
				method: 'PATCH',
			}),
			transformResponse: (response: IMessageResponse) => response.data,
			invalidatesTags: (result, error, id) => [{ type: 'Message', id }],
		}),

		// Получить типы сообщений
		getMessageTypes: builder.query<string[], string>({
			query: botId => ({
				url: `/messages/bot/${botId}/types`,
				method: 'GET',
			}),
			providesTags: (result, error, botId) => [{ type: 'Message', id: botId }],
		}),

		// Получить сообщения по типу
		getMessagesByType: builder.query<
			IMessage[],
			{ botId: string; type: string }
		>({
			query: ({ botId, type }) => ({
				url: `/messages/bot/${botId}/type/${type}`,
				method: 'GET',
			}),
			transformResponse: (response: IMessagesResponse) => response.data,
			providesTags: (result, error, { botId }) => [
				{ type: 'Message', id: botId },
			],
		}),

		// Получить сообщения по языку
		getMessagesByLanguage: builder.query<
			IMessage[],
			{ botId: string; language: string }
		>({
			query: ({ botId, language }) => ({
				url: `/messages/bot/${botId}/language/${language}`,
				method: 'GET',
			}),
			transformResponse: (response: IMessagesResponse) => response.data,
			providesTags: (result, error, { botId }) => [
				{ type: 'Message', id: botId },
			],
		}),

		// Массовое обновление сообщений
		bulkUpdateMessages: builder.mutation<
			void,
			{ botId: string; messages: IBulkUpdateMessageRequest }
		>({
			query: ({ botId, messages }) => ({
				url: `/messages/bot/${botId}/bulk`,
				method: 'PUT',
				body: messages,
			}),
			invalidatesTags: (result, error, { botId }) => [
				{ type: 'Message', id: botId },
			],
		}),
	}),
})

export const {
	useGetBotMessagesQuery,
	useGetMessageByIdQuery,
	useCreateMessageMutation,
	useUpdateMessageMutation,
	useDeleteMessageMutation,
	useToggleMessageStatusMutation,
	useGetMessageTypesQuery,
	useGetMessagesByTypeQuery,
	useGetMessagesByLanguageQuery,
	useBulkUpdateMessagesMutation,
} = messageApi
