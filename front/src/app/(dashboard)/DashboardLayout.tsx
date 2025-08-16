import React from 'react'
import DashboardClientWrapper from './DashboardClientWrapper'

interface DashboardLayoutProps {
	children: React.ReactNode
}

const DashboardLayoutComponent: React.FC<DashboardLayoutProps> = ({
	children,
}) => {
	return <DashboardClientWrapper>{children}</DashboardClientWrapper>
}

export default DashboardLayoutComponent

/*
'use client'
import { ReactNode } from 'react'

import { Notification } from '@/components/ui/Notification/Notification'
import { CreateBotModal } from '@/components/modals/CreateBotModal/CreateBotModal'
import { DashboardLayoutWrapper } from './styled'
import Sidebar from '@/components/Sidebar/Sidebar'
import Header from '@/components/Header/Header'

interface DashboardLayoutProps {
	children: ReactNode
}

export default function DashboardLayoutComponent({
	children,
}: DashboardLayoutProps) {
	return (
		<DashboardLayoutWrapper>
			<Header />
			<Sidebar />
			<main>{children}</main>
			<Notification />
			<CreateBotModal />
		</DashboardLayoutWrapper>
	)
}


*/
