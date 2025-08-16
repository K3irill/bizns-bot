import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AppState {
	// UI состояние
	isLoading: boolean
	sidebarOpen: boolean
	theme: 'light' | 'dark'

	// Выбранные элементы
	selectedBotId: string | null
	selectedTemplateId: string | null

	// Фильтры и поиск
	searchQuery: string
	filterCategory: string | null
	sortBy: string
	sortOrder: 'asc' | 'desc'

	// Пагинация
	currentPage: number
	itemsPerPage: number

	// Уведомления
	notifications: Array<{
		id: string
		type: 'success' | 'error' | 'warning' | 'info'
		message: string
		timestamp: number
	}>

	// Модальные окна
	modals: {
		createBot: boolean
		connectBot: boolean
		editBot: boolean
		deleteBot: boolean
		createProduct: boolean
		editProduct: boolean
		deleteProduct: boolean
		createMessage: boolean
		editMessage: boolean
		deleteMessage: boolean
	}

	modalsParams: {
		createBot: { templateId?: string } | null
		connectBot: any | null
		editBot: any | null
		deleteBot: any | null
		createProduct: any | null
		editProduct: any | null
		deleteProduct: any | null
		createMessage: any | null
		editMessage: any | null
		deleteMessage: any | null
	}
}

const initialState: AppState = {
	isLoading: false,
	sidebarOpen: true,
	theme: 'light',
	selectedBotId: null,
	selectedTemplateId: null,
	searchQuery: '',
	filterCategory: null,
	sortBy: 'createdAt',
	sortOrder: 'desc',
	currentPage: 1,
	itemsPerPage: 10,
	notifications: [],
	modals: {
		createBot: false,
		connectBot: false,
		editBot: false,
		deleteBot: false,
		createProduct: false,
		editProduct: false,
		deleteProduct: false,
		createMessage: false,
		editMessage: false,
		deleteMessage: false,
	},
	modalsParams: {
		createBot: null,
		connectBot: null,
		editBot: null,
		deleteBot: null,
		createProduct: null,
		editProduct: null,
		deleteProduct: null,
		createMessage: null,
		editMessage: null,
		deleteMessage: null,
	},
}

const appSlice = createSlice({
	name: 'app',
	initialState,
	reducers: {
		// UI состояние
		setLoading: (state, action: PayloadAction<boolean>) => {
			state.isLoading = action.payload
		},

		toggleSidebar: state => {
			state.sidebarOpen = !state.sidebarOpen
		},

		setSidebarOpen: (state, action: PayloadAction<boolean>) => {
			state.sidebarOpen = action.payload
		},

		setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
			state.theme = action.payload
		},

		// Выбранные элементы
		setSelectedBotId: (state, action: PayloadAction<string | null>) => {
			state.selectedBotId = action.payload
		},

		setSelectedTemplateId: (state, action: PayloadAction<string | null>) => {
			state.selectedTemplateId = action.payload
		},

		// Фильтры и поиск
		setSearchQuery: (state, action: PayloadAction<string>) => {
			state.searchQuery = action.payload
			state.currentPage = 1 // Сброс на первую страницу при поиске
		},

		setFilterCategory: (state, action: PayloadAction<string | null>) => {
			state.filterCategory = action.payload
			state.currentPage = 1
		},

		setSortBy: (state, action: PayloadAction<string>) => {
			state.sortBy = action.payload
		},

		setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
			state.sortOrder = action.payload
		},

		// Пагинация
		setCurrentPage: (state, action: PayloadAction<number>) => {
			state.currentPage = action.payload
		},

		setItemsPerPage: (state, action: PayloadAction<number>) => {
			state.itemsPerPage = action.payload
			state.currentPage = 1
		},

		// Уведомления
		addNotification: (
			state,
			action: PayloadAction<{
				type: 'success' | 'error' | 'warning' | 'info'
				message: string
			}>
		) => {
			const notification = {
				id: Date.now().toString(),
				...action.payload,
				timestamp: Date.now(),
			}
			state.notifications.push(notification)
		},

		removeNotification: (state, action: PayloadAction<string>) => {
			state.notifications = state.notifications.filter(
				notification => notification.id !== action.payload
			)
		},

		clearNotifications: state => {
			state.notifications = []
		},

		// Модальные окна
		openModal: (
			state,
			action: PayloadAction<{
				modalName: keyof AppState['modals']
				params?: any
			}>
		) => {
			const { modalName, params } = action.payload
			state.modals[modalName] = true
			state.modalsParams[modalName] = params || null
		},

		closeModal: (state, action: PayloadAction<keyof AppState['modals']>) => {
			state.modals[action.payload] = false
		},

		closeAllModals: state => {
			Object.keys(state.modals).forEach(key => {
				state.modals[key as keyof AppState['modals']] = false
			})
		},

		// Сброс состояния
		resetAppState: state => {
			state.selectedBotId = null
			state.selectedTemplateId = null
			state.searchQuery = ''
			state.filterCategory = null
			state.currentPage = 1
			state.notifications = []
			Object.keys(state.modals).forEach(key => {
				state.modals[key as keyof AppState['modals']] = false
			})
		},
	},
})

export const {
	setLoading,
	toggleSidebar,
	setSidebarOpen,
	setTheme,
	setSelectedBotId,
	setSelectedTemplateId,
	setSearchQuery,
	setFilterCategory,
	setSortBy,
	setSortOrder,
	setCurrentPage,
	setItemsPerPage,
	addNotification,
	removeNotification,
	clearNotifications,
	openModal,
	closeModal,
	closeAllModals,
	resetAppState,
} = appSlice.actions

export default appSlice.reducer
