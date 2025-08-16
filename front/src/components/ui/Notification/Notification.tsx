'use client'
import React, { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '@/hooks'
import { removeNotification } from '@/store/slices/appSlice/appSlice'
import styled from 'styled-components'

const NotificationContainer = styled.div`
	position: fixed;
	top: 20px;
	right: 20px;
	z-index: 1000;
	display: flex;
	flex-direction: column;
	gap: 10px;
`

const NotificationItem = styled.div<{ type: string }>`
	padding: 12px 16px;
	border-radius: 8px;
	color: white;
	font-size: 14px;
	font-weight: 500;
	min-width: 300px;
	max-width: 400px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	animation: slideIn 0.3s ease-out;
	position: relative;
	overflow: hidden;

	${({ type }) => {
		switch (type) {
			case 'success':
				return `
					background: linear-gradient(135deg, #4CAF50, #45a049);
					border-left: 4px solid #2E7D32;
				`
			case 'error':
				return `
					background: linear-gradient(135deg, #f44336, #d32f2f);
					border-left: 4px solid #c62828;
				`
			case 'warning':
				return `
					background: linear-gradient(135deg, #ff9800, #f57c00);
					border-left: 4px solid #ef6c00;
				`
			case 'info':
				return `
					background: linear-gradient(135deg, #2196F3, #1976D2);
					border-left: 4px solid #1565C0;
				`
			default:
				return `
					background: linear-gradient(135deg, #757575, #616161);
					border-left: 4px solid #424242;
				`
		}
	}}

	@keyframes slideIn {
		from {
			transform: translateX(100%);
			opacity: 0;
		}
		to {
			transform: translateX(0);
			opacity: 1;
		}
	}

	&.slideOut {
		animation: slideOut 0.3s ease-in forwards;
	}

	@keyframes slideOut {
		from {
			transform: translateX(0);
			opacity: 1;
		}
		to {
			transform: translateX(100%);
			opacity: 0;
		}
	}
`

const CloseButton = styled.button`
	position: absolute;
	top: 8px;
	right: 8px;
	background: none;
	border: none;
	color: white;
	font-size: 16px;
	cursor: pointer;
	opacity: 0.7;
	transition: opacity 0.2s;

	&:hover {
		opacity: 1;
	}
`

const ProgressBar = styled.div<{ duration: number }>`
	position: absolute;
	bottom: 0;
	left: 0;
	height: 3px;
	background: rgba(255, 255, 255, 0.3);
	animation: progress ${({ duration }) => duration}ms linear;

	@keyframes progress {
		from {
			width: 100%;
		}
		to {
			width: 0%;
		}
	}
`

export const Notification: React.FC = () => {
	const dispatch = useAppDispatch()
	const notifications = useAppSelector(state => state.app.notifications)

	useEffect(() => {
		notifications.forEach(notification => {
			const timer = setTimeout(() => {
				dispatch(removeNotification(notification.id))
			}, 5000) // Автоматическое удаление через 5 секунд

			return () => clearTimeout(timer)
		})
	}, [notifications, dispatch])

	const handleClose = (id: string) => {
		dispatch(removeNotification(id))
	}

	if (notifications.length === 0) return null

	return (
		<NotificationContainer>
			{notifications.map(notification => (
				<NotificationItem
					key={notification.id}
					type={notification.type}
					className='notification-item'
				>
					<CloseButton onClick={() => handleClose(notification.id)}>
						×
					</CloseButton>
					{notification.message}
					<ProgressBar duration={5000} />
				</NotificationItem>
			))}
		</NotificationContainer>
	)
}
