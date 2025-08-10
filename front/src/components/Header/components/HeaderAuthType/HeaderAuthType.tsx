'use client'

import React from 'react'
import {
	HAuthTypeContent,
	HeaderAuthTypeStyled,
	HAuthTypeLogo,
	HAuthTypeNav,
	HAuthTypeActivity,
	LinkToAuth,
	HNavLinks,
} from '../../styled'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const HeaderAuthType = () => {
	const pathname = usePathname()
	console.log(pathname)
	const isAuthPAth = pathname === '/auth'
	return (
		<HeaderAuthTypeStyled>
			<HAuthTypeLogo>
				<span>
					<img src='' alt='' />
				</span>
				BiznezBot
			</HAuthTypeLogo>
			<HAuthTypeContent>
				<HAuthTypeNav>
					<HNavLinks href='/about-us'>About us</HNavLinks>
					<HNavLinks href='/about-us'>Contacts</HNavLinks>
				</HAuthTypeNav>
				<HAuthTypeActivity>
					<LinkToAuth>
						{' '}
						{isAuthPAth ? (
							<button onClick={() => window.history.back()}>
								Вернутся назад
							</button>
						) : (
							<Link href={'/auth'}>
								Войти через <span>Telegram</span>
							</Link>
						)}
					</LinkToAuth>
				</HAuthTypeActivity>
			</HAuthTypeContent>
		</HeaderAuthTypeStyled>
	)
}

export default HeaderAuthType
