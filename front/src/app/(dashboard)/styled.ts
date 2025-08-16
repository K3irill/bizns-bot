import styled from 'styled-components'

interface MainContentProps {
	$sidebarCollapsed: boolean
}

export const DashboardLayout = styled.div`
	min-height: 100vh;
	background: #f7fafc;
	display: flex;
`
export const DashboardLayoutWrapper = styled.div``

export const MainContent = styled.main<MainContentProps>`
	margin-left: ${props => (props.$sidebarCollapsed ? '70px' : '280px')};
	min-height: 100vh;
	transition: margin-left 0.3s ease;
	padding: 20px;
	flex: 1;
`
