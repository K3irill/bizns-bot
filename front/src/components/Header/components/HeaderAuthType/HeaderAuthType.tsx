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

const HeaderAuthType = () => {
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
						<Link href={'/'}>Телеграм Бот</Link>
					</LinkToAuth>
				</HAuthTypeActivity>
			</HAuthTypeContent>
		</HeaderAuthTypeStyled>
	)
}

export default HeaderAuthType
