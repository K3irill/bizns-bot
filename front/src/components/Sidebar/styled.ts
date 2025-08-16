import { Colors } from '@/lib/constants/Colors'
import styled from 'styled-components'

interface SidebarContainerProps {
	$isCollapsed: boolean
}

interface NavItemProps {
	$isActive: boolean
}

export const SidebarContainer = styled.div<SidebarContainerProps>`
	width: ${props => (props.$isCollapsed ? '70px' : '280px')};
	height: 100vh;
	background: #ffffff;
	border-right: 1px solid #e2e8f0;
	position: fixed;
	left: 0;
	top: 0;
	z-index: 1000;
	transition: width 0.3s ease;
	box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
	display: flex;
	flex-direction: column;
`

export const SidebarHeader = styled.div<{ isCollapsed?: boolean }>`
	padding: 20px 10px;
	border-bottom: 1px solid #e2e8f0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;

	${p => p.isCollapsed && `justify-content: center;`}
`

export const SidebarLogo = styled.div`
	display: flex;
	align-items: center;
	gap: 12px;

	.logo-icon {
		font-size: 24px;
	}

	.logo-text {
		font-size: 20px;
		font-weight: 700;
		color: #2d3748;
		font-family: var(--font-inter), sans-serif;
	}
`

export const CollapseButton = styled.button`
	background: none;
	border: none;
	font-size: 18px;
	cursor: pointer;
	padding: 8px;
	border-radius: 6px;
	color: #718096;
	transition: all 0.2s ease;

	&:hover {
		background: #f7fafc;
		color: #2d3748;
	}
`

export const SidebarNav = styled.nav`
	flex: 1;
	padding: 20px 0;
	overflow-y: auto;
`

export const NavItem = styled.div<NavItemProps>`
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 12px 10px;
	margin: 4px 12px;
	border-radius: 8px;
	cursor: pointer;
	transition: all 0.2s ease;
	background: ${props => (props.$isActive ? '#ebf8ff' : 'transparent')};
	color: ${props => (props.$isActive ? '#2b6cb0' : '#4a5568')};

	&:hover {
		background: ${props => (props.$isActive ? '#bee3f8' : '#f7fafc')};
	}
`

export const NavIcon = styled.span`
	font-size: 20px;
	min-width: 20px;
	text-align: center;
`

export const NavText = styled.span`
	font-size: 14px;
	font-weight: 500;
	font-family: var(--font-inter), sans-serif;
	white-space: nowrap;
`

export const SidebarFooter = styled.div`
	padding: 20px 10px;
	border-top: 1px solid #e2e8f0;
	background: #494949e2;
`

export const UserInfo = styled.div<{ isCollapsed?: boolean }>`
	cursor: pointer;
	display: flex;
	align-items: center;

	gap: 12px;
	margin-bottom: 12px;

	${p => p.isCollapsed && `justify-content: center;`}
`

export const UserAvatar = styled.div`
	width: 40px;
	height: 40px;
	border-radius: 50%;
	background: #e2e8f0;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 18px;
	overflow: hidden;
	position: relative;
	img {
		position: absolute;
		object-fit: cover;
		width: 100%;
		height: auto;
	}
`

export const UserName = styled.div`
	font-size: 14px;
	font-weight: 600;
	color: #f1f1f1;
	font-family: var(--font-inter), sans-serif;

	small {
		display: block;
		font-size: 12px;
		color: #718096;
		font-weight: 400;
	}
`

export const LogoutButton = styled.button`
	width: 100%;
	padding: 8px 12px;
	background: #fed7d7;
	border: 1px solid #feb2b2;
	border-radius: 6px;
	color: #c53030;
	font-size: 12px;
	font-weight: 500;
	cursor: pointer;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;

	&:hover {
		background: #feb2b2;
	}
`

export const UserPersonalInfo = styled.div`
	display: flex;
	flex-direction: column;
	gap: 4px;
`

export const UserUsername = styled.div`
	color: ${Colors.Main.telegram};
	font-size: 12px;
`
