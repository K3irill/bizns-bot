'use client'

import React from 'react'
import {
	HAuthTypeContent,
	HeaderAuthTypeStyled,
	HAuthTypeLogo,
	HAuthTypeNav,
	HAuthTypeActivity,
} from '../../styled'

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
				<HAuthTypeNav></HAuthTypeNav>
				<HAuthTypeActivity></HAuthTypeActivity>
			</HAuthTypeContent>
		</HeaderAuthTypeStyled>
	)
}

export default HeaderAuthType
