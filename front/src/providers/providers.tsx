'use client'

import { ReactNode, FC } from 'react'
import { Provider } from 'react-redux'
import { store } from '@/store/store'

import { IUser } from '@/types/user/IUser'

interface ProvidersProps {
	user?: IUser
	children: ReactNode
}

export const Providers: FC<ProvidersProps> = ({ user, children }) => (
	<Provider store={store}>
		<ProvidersInner user={user}>{children}</ProvidersInner>
	</Provider>
)

const ProvidersInner: FC<ProvidersProps> = ({ children }) => {
	return <>{children}</>
}
