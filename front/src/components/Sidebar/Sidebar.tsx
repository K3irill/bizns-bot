'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
	SidebarContainer,
	SidebarHeader,
	SidebarLogo,
	SidebarNav,
	NavItem,
	NavIcon,
	NavText,
	SidebarFooter,
	UserInfo,
	UserAvatar,
	UserName,
	LogoutButton,
	CollapseButton,
	UserPersonalInfo,
	UserUsername,
} from './styled'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'

import { useHandleLogOut } from '@/lib/utils/handleLogOut'

interface SidebarProps {
	isCollapsed?: boolean
	onToggle?: () => void
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed = false, onToggle }) => {
	const pathname = usePathname()
	const router = useRouter()

	const handleLogOut = useHandleLogOut()
	const { user } = useSelector((state: RootState) => state.user)
	const navItems = [
		{
			href: '/',
			icon: '🏠',
			text: 'Главная',
			exact: true,
		},
		{
			href: '/bots',
			icon: '🤖',
			text: 'Мои боты',
		},
		{
			href: '/templates',
			icon: '📋',
			text: 'Шаблоны',
		},
		{
			href: '/profile',
			icon: '👤',
			text: 'Профиль',
		},
	]

	const isActive = (href: string, exact: boolean = false) => {
		if (exact) {
			return pathname === href
		}
		return pathname.startsWith(href)
	}

	function logOutWithConfirm() {
		const isConfirmed = confirm('Вы действительно хотите выйти🐈‍⬛?')
		if (isConfirmed) {
			handleLogOut()
		}
	}

	return (
		<SidebarContainer $isCollapsed={isCollapsed}>
			<SidebarHeader isCollapsed={isCollapsed}>
				{!isCollapsed && (
					<SidebarLogo>
						<span className='logo-icon'>🚀</span>
						<span className='logo-text'>BiznezBot</span>
					</SidebarLogo>
				)}
				<CollapseButton onClick={onToggle}>
					{isCollapsed ? '→' : '←'}
				</CollapseButton>
			</SidebarHeader>

			<SidebarNav>
				{navItems.map(item => (
					<Link key={item.href} href={item.href} passHref title={item.text}>
						<NavItem $isActive={isActive(item.href, item.exact)}>
							<NavIcon>{item.icon}</NavIcon>
							{!isCollapsed && <NavText>{item.text}</NavText>}
						</NavItem>
					</Link>
				))}
			</SidebarNav>

			<SidebarFooter>
				<UserInfo
					onClick={() => router.push('/profile')}
					isCollapsed={isCollapsed}
					title='Профиль'
				>
					<UserAvatar>
						{user?.photoUrl ? <img src={user?.photoUrl} alt='👤' /> : '👤'}
					</UserAvatar>
					{!isCollapsed && (
						<UserPersonalInfo>
							<UserName>
								{user?.firstName} {user?.lastName}
							</UserName>
							<UserUsername>@{user?.username}</UserUsername>
						</UserPersonalInfo>
					)}
				</UserInfo>
				{!isCollapsed && (
					<LogoutButton onClick={logOutWithConfirm}>Выйти</LogoutButton>
				)}
			</SidebarFooter>
		</SidebarContainer>
	)
}

export default Sidebar
