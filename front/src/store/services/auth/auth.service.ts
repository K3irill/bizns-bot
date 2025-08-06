import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../axiosBaseQuery'

export const authApi = createApi({
	reducerPath: 'authApi',
	baseQuery: axiosBaseQuery(),
	endpoints: builder => ({
		// loginUserByEmail: builder.mutation<IUserLoginResponse, IUserLogin>({
		// 	query: ({ email, password }) => ({
		// 		url: `/auth/login`,
		// 		method: 'POST',
		// 		body: {
		// 			email,
		// 			password,
		// 		},
		// 		params: {},
		// 	}),
		// }),
		// registerUserByEmail: builder.mutation<IUserRegisterResponse, IUserLogin>({
		// 	query: ({ name, email, password, username }) => ({
		// 		url: `/auth/register`,
		// 		method: 'POST',
		// 		body: {
		// 			name,
		// 			email,
		// 			password,
		// 			username,
		// 		},
		// 		params: {},
		// 	}),
		// }),
		// logout: builder.mutation<void, void>({
		// 	query: () => ({
		// 		url: '/auth/logout',
		// 		method: 'POST',
		// 		params: {},
		// 	}),
		// }),
	}),
})

export const {} = authApi
