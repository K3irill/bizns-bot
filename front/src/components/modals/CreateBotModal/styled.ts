import styled from 'styled-components'

export const ModalOverlay = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(0, 0, 0, 0.5);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 1000;
`

export const ModalContent = styled.div`
	background: white;
	border-radius: 12px;
	padding: 30px;
	max-width: 500px;
	width: 90%;
	max-height: 80vh;
	overflow-y: auto;
	box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
`

export const ModalHeader = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20px;
`

export const ModalTitle = styled.h2`
	font-size: 1.5rem;
	font-weight: 600;
	color: #2d3748;
	margin: 0;
	font-family: var(--font-inter), sans-serif;
`

export const CloseButton = styled.button`
	background: none;
	border: none;
	font-size: 1.5rem;
	cursor: pointer;
	color: #718096;
	transition: color 0.2s;

	&:hover {
		color: #2d3748;
	}
`

export const Form = styled.form`
	display: flex;
	flex-direction: column;
	gap: 20px;
`

export const FormGroup = styled.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
`

export const Label = styled.label`
	font-size: 14px;
	font-weight: 600;
	color: #4a5568;
	font-family: var(--font-inter), sans-serif;
`

export const Hint = styled.label`
	display: inline-block;
	width: fit-content;
	font-size: 10px;
	font-weight: 600;
	color: #038ba7;
	text-decoration: underline;
	font-family: var(--font-inter), sans-serif;

	&:hover {
		color: #03bce6;
		text-decoration: none;
	}
`

export const Input = styled.input`
	padding: 12px 16px;
	border: 1px solid #e2e8f0;
	border-radius: 8px;
	font-size: 14px;
	font-family: var(--font-inter), sans-serif;

	&:focus {
		outline: none;
		border-color: #4299e1;
		box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
	}
`

export const Select = styled.select`
	padding: 12px 16px;
	border: 1px solid #e2e8f0;
	border-radius: 8px;
	font-size: 14px;
	font-family: var(--font-inter), sans-serif;
	background: white;

	&:focus {
		outline: none;
		border-color: #4299e1;
		box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
	}
`

export const TextArea = styled.textarea`
	padding: 12px 16px;
	border: 1px solid #e2e8f0;
	border-radius: 8px;
	font-size: 14px;
	font-family: var(--font-inter), sans-serif;
	resize: vertical;
	min-height: 100px;

	&:focus {
		outline: none;
		border-color: #4299e1;
		box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
	}
`

export const ButtonGroup = styled.div`
	display: flex;
	gap: 12px;
	justify-content: flex-end;
	margin-top: 20px;
`

export const Button = styled.button<{ $variant: 'primary' | 'secondary' }>`
	padding: 12px 24px;
	border-radius: 8px;
	border: none;
	font-size: 14px;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s;
	font-family: var(--font-inter), sans-serif;

	${({ $variant }) =>
		$variant === 'primary'
			? `
		background: #4299e1;
		color: white;
		&:hover {
			background: #3182ce;
		}
		&:disabled {
			background: #cbd5e0;
			cursor: not-allowed;
		}
	`
			: `
		background: #e2e8f0;
		color: #4a5568;
		&:hover {
			background: #cbd5e0;
		}
	`}
`

export const LoadingSpinner = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 20px;
	color: #718096;
`
