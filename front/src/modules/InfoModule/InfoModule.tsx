'use client'

import React from 'react'
import { InfoModuleContent, InfoModuleStyled } from './styled'
import Container from '@/components/Container/Container'

const InfoModule = () => {
	return (
		<InfoModuleStyled>
			<Container>
				<InfoModuleContent>InfoModule</InfoModuleContent>
			</Container>
		</InfoModuleStyled>
	)
}

export default InfoModule
