import styled from 'styled-components'

export const ModalOverlay = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(0, 0, 0, 0.5);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 1000;
`

export const ModalContent = styled.div<{ type?: string }>`
	background: white;
	border-radius: 12px;
	padding: 30px;
	max-width: 500px;
	width: 90%;
	max-height: 80vh;
	overflow-y: auto;
	box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);

	${p =>
		p.type === 'danger' &&
		`	background: #3e1111f5;
      border: 2px solid #9d0a0af5;
     	box-shadow: 0 20px 25px -5px rgba(43, 12, 12, 0.1);`}
`

export const ModalHeader = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20px;
`

export const ModalTitle = styled.h2<{ type?: string }>`
	font-size: 1.5rem;
	font-weight: 600;
	color: #2d3748;
	line-height: 1.2;
	margin: 0;
	font-family: var(--font-inter), sans-serif;

	${p => p.type === 'danger' && `	color: #cecfd1;`}
`

export const CloseButton = styled.button`
	background: none;
	border: none;
	font-size: 1.5rem;
	cursor: pointer;
	color: #718096;
	transition: color 0.2s;

	&:hover {
		color: #2d3748;
	}
`
