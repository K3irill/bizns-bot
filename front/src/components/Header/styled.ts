import { motion } from 'framer-motion'
import styled from 'styled-components'
import { EnHeaderType } from './Header.types'
import { Colors } from '@/lib/constants/Colors'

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
	color: ${Colors.Main.biznez};
	flex: none;
	order: 0;
	flex-grow: 0;
`

export const HAuthTypeContent = styled.div`
	width: 100%;
	border-radius: 20px;
	background: #ffffff;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 15px 25px;
	height: 70px;
	box-shadow: 0px 0px 50px rgba(80, 54, 234, 0.1);
`

export const HAuthTypeNav = styled.nav`
	display: flex;
	gap: 15px;
`

export const HNavLinks = styled.a`
	font-size: 20px;
	transition: color 0.4s ease;

	&:hover {
		color: ${Colors.Hover.link};
	}
`

export const HAuthTypeActivity = styled.div``

export const LinkToAuth = styled.div`
	background: ${Colors.Main.biznez};
	border: 2px solid transparent;
	padding: 15px 20px;
	border-radius: 12px;
	cursor: pointer;
	transition: all 0.4s ease;
	position: relative;

	a,
	button {
		border: none;
		background: transparent;
		transition: all 0.4s ease;
		color: #fff;
		font-size: 16px;
		cursor: pointer;

		&::after {
			content: '';
			position: absolute;
			width: 100%;
			height: 100%;
			top: 0;
			left: 0;
		}
	}

	a {
		font-size: 14px;
	}

	span {
		font-size: 19px;
		color: #259cd8;
	}

	&:hover {
		background: transparent;
		a {
			color: ${Colors.Main.biznez};
		}
		border-color: ${Colors.Main.biznez};
	}
`
