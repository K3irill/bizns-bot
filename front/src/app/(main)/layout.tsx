import Header from '@/components/Header/Header'
import { bungeeOutline, bungeeShade, gugi } from '@/assets/fonts/fonts'
import { EnHeaderType } from '@/components/Header/Header.types'
import { Providers } from '@/providers/providers'
import '@/styles/globals.scss'
import { getCurrentUserWithCookie } from '@/lib/utils/getCurrentUserWithCookie'
import StyledComponentsRegistry from '@/components/StyledComponentsRegistry/StyledComponentsRegistry.tsx'

export const metadata = {
	title: 'BiznezBot',
	description: '',
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	const currentUser = await getCurrentUserWithCookie()

	return (
		<html lang='en'>
			<body
				className={` ${bungeeOutline.variable}  ${bungeeShade.variable}  ${gugi.variable}`}
			>
				<Providers user={currentUser?.data}>
					<StyledComponentsRegistry>
						<Header type={EnHeaderType.Main} />
						<main>{children}</main>
					</StyledComponentsRegistry>
				</Providers>
			</body>
		</html>
	)
}
