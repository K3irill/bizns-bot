import styled, { keyframes } from 'styled-components'

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`
export const LoaderContainer = styled.div`
	background: linear-gradient(120deg, #0f20276e, #203a436f, #2c53647e);
	display: flex;
	justify-content: center;
	align-items: center;
	position: absolute;
	width: 100%;
	height: 100%;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
`

export const LoaderWrapper = styled.div`
	display: inline-block;
	width: 48px;
	height: 48px;
	position: relative;
`

export const LoaderCircle = styled.div`
	box-sizing: border-box;
	display: block;
	position: absolute;
	width: 48px;
	height: 48px;
	margin: 6px;
	border: 6px solid #3b82f6;
	border-radius: 50%;
	border-top-color: transparent;
	animation: ${spin} 1.2s linear infinite;
`
