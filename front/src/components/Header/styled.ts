import { motion } from 'framer-motion'
import styled from 'styled-components'
import { EnHeaderType } from './Header.types'

export const HeaderStyled = styled(motion.header)<{ type?: EnHeaderType }>``

export const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap 15px;
`
export const HeaderAuthTypeStyled = styled.div`
	width: 100%;
	display: flex;
	gap: 16px;
	padding: 16px;
`

export const HAuthTypeLogo = styled.div`
	width: 254px;
	height: 70px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #ffffff;
	box-shadow: 0px 0px 50px rgba(80, 54, 234, 0.1);
	border-radius: 20px;
	font-size: 30px;
	font-weight: 900;
	color: #1f5788;
	flex: none;
	order: 0;
	flex-grow: 0;
`

export const HAuthTypeContent = styled.div`
	width: 100%;
	border-radius: 20px;
	background: #ffffff;
	height: 70px;
	box-shadow: 0px 0px 50px rgba(80, 54, 234, 0.1);
`

export const HAuthTypeNav = styled.div``

export const HAuthTypeActivity = styled.div``
