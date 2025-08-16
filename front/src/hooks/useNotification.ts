import { useAppDispatch } from './useAppDispatch'
import { addNotification } from '@/store/slices/appSlice/appSlice'

export const useNotification = () => {
	const dispatch = useAppDispatch()

	const showNotification = (
		type: 'success' | 'error' | 'warning' | 'info',
		message: string
	) => {
		dispatch(addNotification({ type, message }))
	}

	const showSuccess = (message: string) => {
		showNotification('success', message)
	}

	const showError = (message: string) => {
		showNotification('error', message)
	}

	const showWarning = (message: string) => {
		showNotification('warning', message)
	}

	const showInfo = (message: string) => {
		showNotification('info', message)
	}

	return {
		showNotification,
		showSuccess,
		showError,
		showWarning,
		showInfo,
	}
}
