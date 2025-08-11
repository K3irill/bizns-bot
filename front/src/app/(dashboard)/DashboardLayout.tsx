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
