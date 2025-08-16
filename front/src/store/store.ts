import { configureStore } from '@reduxjs/toolkit'
import userReducer from './slices/userSlice/userSlice'
import appReducer from './slices/appSlice/appSlice'
import { authApi } from './services/auth/auth.service'
import { userApi } from './services/user/user.service'
import { botApi } from './services/bot/bot.service'
import { templateApi } from './services/template/template.service'
import { productApi } from './services/product/product.service'
import { orderApi } from './services/order/order.service'
import { messageApi } from './services/message/message.service'
import { botInstanceApi } from './services/botInstance/botInstance.service'

export const store = configureStore({
	reducer: {
		user: userReducer,
		app: appReducer,
		[authApi.reducerPath]: authApi.reducer,
		[userApi.reducerPath]: userApi.reducer,
		[botApi.reducerPath]: botApi.reducer,
		[templateApi.reducerPath]: templateApi.reducer,
		[productApi.reducerPath]: productApi.reducer,
		[orderApi.reducerPath]: orderApi.reducer,
		[messageApi.reducerPath]: messageApi.reducer,
		[botInstanceApi.reducerPath]: botInstanceApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(
			authApi.middleware,
			userApi.middleware,
			botApi.middleware,
			templateApi.middleware,
			productApi.middleware,
			orderApi.middleware,
			messageApi.middleware,
			botInstanceApi.middleware
		),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
