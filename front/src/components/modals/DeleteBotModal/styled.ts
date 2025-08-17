import styled from 'styled-components'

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

export const Button = styled.button<{
	$variant: 'primary' | 'secondary' | 'danger'
}>`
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
			: $variant === 'danger'
			? `
		background: #db1111;
		color: white;
		&:hover {
			background: #9d0a0a;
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
