import styled from 'styled-components'

interface BotStatusProps {
	$isActive: boolean
}

export const DashboardContainer = styled.div`
	max-width: 1200px;
	margin: 0 auto;
`

export const DashboardHeader = styled.div`
	margin-bottom: 40px;
`

export const DashboardTitle = styled.h1`
	font-size: 2.5rem;
	font-weight: 700;
	color: #2d3748;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const DashboardSubtitle = styled.p`
	font-size: 1.1rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const StatsGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
	gap: 20px;
	margin-bottom: 40px;
`

export const StatCard = styled.div`
	background: #ffffff;
	padding: 24px;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
	display: flex;
	align-items: center;
	gap: 16px;
	transition: transform 0.2s ease, box-shadow 0.2s ease;

	&:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
	}
`

export const StatIcon = styled.div`
	font-size: 2rem;
	width: 60px;
	height: 60px;
	background: #ebf8ff;
	border-radius: 12px;
	display: flex;
	align-items: center;
	justify-content: center;
`

export const StatValue = styled.div`
	font-size: 2rem;
	font-weight: 700;
	color: #2d3748;
	font-family: var(--font-inter), sans-serif;
`

export const StatLabel = styled.div`
	font-size: 0.9rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const QuickActions = styled.div`
	margin-bottom: 40px;

	h2 {
		font-size: 1.5rem;
		font-weight: 600;
		color: #2d3748;
		margin-bottom: 20px;
		font-family: var(--font-inter), sans-serif;
	}

	.actions-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 20px;
	}
`

export const ActionCard = styled.a`
	background: #ffffff;
	padding: 24px;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
	display: flex;
	align-items: center;
	gap: 16px;
	text-decoration: none;
	transition: all 0.2s ease;

	&:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
		border-color: #4299e1;
	}
`

export const ActionIcon = styled.div`
	font-size: 2rem;
	width: 60px;
	height: 60px;
	background: #f0fff4;
	border-radius: 12px;
	display: flex;
	align-items: center;
	justify-content: center;
`

export const ActionTitle = styled.div`
	font-size: 1.1rem;
	font-weight: 600;
	color: #2d3748;
	margin-bottom: 4px;
	font-family: var(--font-inter), sans-serif;
`

export const ActionDescription = styled.div`
	font-size: 0.9rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const RecentBots = styled.div`
	h2 {
		font-size: 1.5rem;
		font-weight: 600;
		color: #2d3748;
		margin-bottom: 20px;
		font-family: var(--font-inter), sans-serif;
	}

	.bots-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 20px;
	}
`

export const BotCard = styled.div`
	background: #ffffff;
	padding: 20px;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
	display: flex;
	justify-content: space-between;
	align-items: center;
	transition: transform 0.2s ease, box-shadow 0.2s ease;

	&:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
	}
`

export const BotName = styled.div`
	font-size: 1.1rem;
	font-weight: 600;
	color: #2d3748;
	margin-bottom: 4px;
	font-family: var(--font-inter), sans-serif;
`

export const BotLastUpdate = styled.div`
	font-size: 0.8rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const BotStatus = styled.div<BotStatusProps>`
	font-size: 0.9rem;
	font-weight: 500;
	padding: 6px 12px;
	border-radius: 20px;
	background: ${props => (props.$isActive ? '#f0fff4' : '#fed7d7')};
	color: ${props => (props.$isActive ? '#22543d' : '#c53030')};
	font-family: var(--font-inter), sans-serif;
`
