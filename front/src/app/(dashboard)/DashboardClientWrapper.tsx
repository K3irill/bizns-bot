'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/Sidebar/Sidebar'
import { MainContent } from './styled'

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
		</>
	)
}

export default DashboardClientWrapper
