'use client'

import React, { FC } from 'react'
import { EnHeaderType, type IHeader } from './Header.types'
import Container from '@/components/Container/Container'
import { HeaderContent, HeaderStyled } from './styled'
import HeaderAuthType from './components/HeaderAuthType/HeaderAuthType'
import HeaderMainType from './components/HeaderMainType/HeaderMainType'

const Header: FC<IHeader> = ({ type }) => {
	return (
		<HeaderStyled className='header' type={type}>
			<Container>
				<HeaderContent>
					{type === EnHeaderType.Auth && <HeaderAuthType />}
					{type === EnHeaderType.Main && <HeaderMainType />}
				</HeaderContent>
			</Container>
		</HeaderStyled>
	)
}

export default Header
