'use client'
import { Notification } from '@/components/ui/Notification/Notification'

import React, { useState } from 'react'
import Sidebar from '@/components/Sidebar/Sidebar'
import { MainContent } from './styled'
import ModalsLayout from '@/components/modals/Modal/ModalsLayout'

interface DashboardClientWrapperProps {
	children: React.ReactNode
}

const DashboardClientWrapper: React.FC<DashboardClientWrapperProps> = ({
	children,
}) => {
	const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

	const toggleSidebar = () => {
		setIsSidebarCollapsed(!isSidebarCollapsed)
	}

	return (
		<>
			<Sidebar isCollapsed={isSidebarCollapsed} onToggle={toggleSidebar} />
			<MainContent $sidebarCollapsed={isSidebarCollapsed}>
				{children}
			</MainContent>
			<Notification />
			<ModalsLayout />
		</>
	)
}

export default DashboardClientWrapper
