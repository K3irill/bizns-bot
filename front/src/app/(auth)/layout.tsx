import Header from '@/components/Header/Header'
import { EnHeaderType } from '@/components/Header/Header.types'

import { Providers } from '@/providers/providers'
import '@/styles/globals.scss'
import { bungeeOutline, bungeeShade, gugi, inter } from '@/assets/fonts/fonts'
import StyledComponentsRegistry from '@/components/StyledComponentsRegistry/StyledComponentsRegistry.tsx'

export const metadata = {
	title: 'BiznezBot',
	description: '',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang='en'>
			<body
				className={`${bungeeOutline.variable} ${bungeeShade.variable} ${gugi.variable} ${inter.variable}`}
			>
				<Providers>
					<StyledComponentsRegistry>
						<Header type={EnHeaderType.Auth} />

						{children}
					</StyledComponentsRegistry>
				</Providers>
			</body>
		</html>
	)
}
