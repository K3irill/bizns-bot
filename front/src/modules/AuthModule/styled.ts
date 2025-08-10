import { Colors } from '@/lib/constants/Colors'
import styled from 'styled-components'

export const AuthModuleStyled = styled.div`
	padding-top: 150px;
`
export const TelegramIframeButton = styled.div`
	margin-bottom: 15px;
`

export const AuthModuleContent = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	gap: 35px;
`

export const AuthModuleColumn = styled.div<{ isWidget?: boolean }>`
	position: relative;
	overflow: hidden;
	width: 350px;
	height: 250px;
	border-radius: 20px;
	background: #ffffff;
	box-shadow: 0px 0px 50px rgba(80, 54, 234, 0.1);
	padding: 45px;
	transition: box-shadow 0.5s;

	&:hover {
		box-shadow: 0px 0px 50px rgba(54, 102, 234, 0.527);
	}

	${p =>
		p.isWidget &&
		`
      background-image: url(images/biznezBot-widget.jpg);
      background-position:center;
      background-size: cover;
    `}s
`

export const AuthModuleTitle = styled.div`
	text-align: center;
	line-height: 1.2;
	font-size: 20px;
	font-weight: 900;
	color: ${Colors.Main.biznez};
	margin-bottom: 25px;

	span {
		display: block;
		font-size: 24px;
		color: ${Colors.Main.telegram};
	}
`

export const AuthModuleHelpText = styled.div`
	font-size: 8px;
	text-align: center;
	color: ${Colors.Main.biznez};
`
