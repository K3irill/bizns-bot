import { bungeeOutline, bungeeShade, gugi, inter } from '@/assets/fonts/fonts'
import { Providers } from '@/providers/providers'
import '@/styles/globals.scss'
import { getCurrentUserWithCookie } from '@/lib/utils/getCurrentUserWithCookie'
import StyledComponentsRegistry from '@/components/StyledComponentsRegistry/StyledComponentsRegistry.tsx'
import DashboardLayoutComponent from './DashboardLayout'

export const metadata = {
	title: 'BiznezBot - Dashboard',
	description: 'Управление ботами',
}

export default async function DashboardRootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const currentUser = await getCurrentUserWithCookie()

	return (
		<html lang='ru'>
			<body
				className={`${bungeeOutline.variable} ${bungeeShade.variable} ${gugi.variable} ${inter.variable}`}
			>
				<Providers user={currentUser?.data}>
					<StyledComponentsRegistry>
						<DashboardLayoutComponent>{children}</DashboardLayoutComponent>
					</StyledComponentsRegistry>
				</Providers>
			</body>
		</html>
	)
}
