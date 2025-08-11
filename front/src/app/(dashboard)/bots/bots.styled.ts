import styled from 'styled-components'

interface StatusBadgeProps {
	$status: string
}

interface ActionButtonProps {
	$variant: 'primary' | 'secondary'
}

export const BotsContainer = styled.div`
	max-width: 1200px;
	margin: 0 auto;
`

export const BotsHeader = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	margin-bottom: 30px;
`

export const BotsTitle = styled.h1`
	font-size: 2.5rem;
	font-weight: 700;
	color: #2d3748;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const BotsSubtitle = styled.p`
	font-size: 1.1rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const CreateBotButton = styled.a`
	background: #4299e1;
	color: white;
	padding: 12px 24px;
	border-radius: 8px;
	text-decoration: none;
	font-weight: 600;
	font-size: 14px;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;

	&:hover {
		background: #3182ce;
		transform: translateY(-1px);
	}
`

export const SearchBar = styled.div`
	margin-bottom: 30px;

	input {
		width: 100%;
		max-width: 400px;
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

		&::placeholder {
			color: #a0aec0;
		}
	}
`

export const BotsTable = styled.div`
	background: white;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
	overflow: hidden;
`

export const TableHeader = styled.div`
	display: grid;
	grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1.5fr 1.5fr;
	gap: 20px;
	padding: 16px 20px;
	background: #f7fafc;
	border-bottom: 1px solid #e2e8f0;
	font-weight: 600;
	font-size: 14px;
	color: #4a5568;
	font-family: var(--font-inter), sans-serif;
`

export const TableRow = styled.div`
	display: grid;
	grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1.5fr 1.5fr;
	gap: 20px;
	padding: 16px 20px;
	border-bottom: 1px solid #f7fafc;
	align-items: center;
	transition: background-color 0.2s ease;

	&:hover {
		background: #f7fafc;
	}

	&:last-child {
		border-bottom: none;
	}
`

export const TableCell = styled.div`
	font-size: 14px;
	color: #2d3748;
	font-family: var(--font-inter), sans-serif;

	.bot-name {
		font-weight: 600;
		margin-bottom: 4px;
	}

	.actions {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
	}
`

export const StatusBadge = styled.div<StatusBadgeProps>`
	display: inline-flex;
	align-items: center;
	padding: 4px 12px;
	border-radius: 20px;
	font-size: 12px;
	font-weight: 500;
	background: ${props => (props.$status === 'green' ? '#f0fff4' : '#fed7d7')};
	color: ${props => (props.$status === 'green' ? '#22543d' : '#c53030')};
	font-family: var(--font-inter), sans-serif;
`

export const ActionButton = styled.a<ActionButtonProps>`
	padding: 6px 12px;
	border-radius: 6px;
	font-size: 12px;
	font-weight: 500;
	text-decoration: none;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;

	${props =>
		props.$variant === 'primary' &&
		`
		background: #4299e1;
		color: white;

		&:hover {
			background: #3182ce;
		}
	`}

	${props =>
		props.$variant === 'secondary' &&
		`
		background: #e2e8f0;
		color: #4a5568;

		&:hover {
			background: #cbd5e0;
		}
	`}
`

export const EmptyState = styled.div`
	text-align: center;
	padding: 60px 20px;
	background: white;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
`

export const EmptyIcon = styled.div`
	font-size: 4rem;
	margin-bottom: 20px;
`

export const EmptyTitle = styled.h3`
	font-size: 1.5rem;
	font-weight: 600;
	color: #2d3748;
	margin-bottom: 12px;
	font-family: var(--font-inter), sans-serif;
`

export const EmptyDescription = styled.p`
	font-size: 1rem;
	color: #718096;
	margin-bottom: 30px;
	font-family: var(--font-inter), sans-serif;
`
