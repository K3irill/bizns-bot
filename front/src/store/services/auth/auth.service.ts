import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'
import { IUserRequest, IUserResponse } from '@/types/user/IUser'

export const authApi = createApi({
	reducerPath: 'authApi',
	baseQuery: axiosBaseQuery(),
	endpoints: builder => ({
		telegramAuth: builder.mutation<IUserResponse, { user: IUserRequest }>({
			query: ({ user }) => ({
				url: `/auth/telegram`,
				method: 'POST',
				body: { ...user },
			}),
		}),
	}),
})

export const { useTelegramAuthMutation } = authApi
