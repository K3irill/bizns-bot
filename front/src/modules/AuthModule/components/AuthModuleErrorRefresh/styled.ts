import styled from 'styled-components'

export const AuthModuleErrRefreshStyled = styled.div`
	position: absolute;
	background: white;
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	top: 0;
	left: 0;
	flex-direction: column;
	padding: 20px;
	gap: 15px;

	button {
		background: #940404;
		border: 2px solid transparent;
		padding: 10px 15px;
		border-radius: 8px;
		cursor: pointer;
		transition: all 0.4s ease;
		position: relative;
		color: #fff;

		&:hover {
			background: #01293bff;
		}
	}
`
