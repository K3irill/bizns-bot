import React from 'react'
import {
	CloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	ModalTitle,
} from './styled'
import { useAppDispatch } from '@/hooks'
import { closeModal } from '@/store/slices/appSlice/appSlice'

type IModal = {
	modalType:
		| 'createBot'
		| 'connectBot'
		| 'deleteBot'
		| 'createProduct'
		| 'deleteProduct'
		| 'createMessage'
		| 'deleteMessage'
		| 'editBot'
		| 'editProduct'
		| 'editMessage'
	children: React.ReactElement | string | React.ReactNode
	title: string | TrustedHTML
	handleClose?: () => void
	type?: 'danger'
}

export const Modal = ({
	title,
	type,
	modalType,
	children,
	handleClose,
}: IModal) => {
	const dispatch = useAppDispatch()

	const onHandleClose = () => {
		if (handleClose) {
			handleClose()
		} else if (modalType) {
			dispatch(closeModal(modalType))
		}
	}

	return (
		<>
			<ModalOverlay onClick={onHandleClose}>
				<ModalContent type={type} onClick={e => e.stopPropagation()}>
					<ModalHeader>
						<ModalTitle
							type={type}
							dangerouslySetInnerHTML={{ __html: title }}
						/>
						<CloseButton onClick={onHandleClose}>×</CloseButton>
					</ModalHeader>

					{children}
				</ModalContent>
			</ModalOverlay>
		</>
	)
}
