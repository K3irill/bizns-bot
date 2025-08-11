import { Bungee_Outline, Bungee_Shade, Gugi, Inter } from 'next/font/google'

export const bungeeOutline = Bungee_Outline({
	variable: '--font-bungee-outline',
	weight: '400',
	subsets: ['latin'],
})

export const bungeeShade = Bungee_Shade({
	variable: '--font-bungee-shade',
	weight: '400',
	subsets: ['latin'],
})

export const gugi = Gugi({
	variable: '--font-gugi-sans',
	weight: '400',
	subsets: ['latin'],
})

export const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
	display: 'swap',
})
