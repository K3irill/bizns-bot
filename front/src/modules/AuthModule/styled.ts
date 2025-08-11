import { Colors } from '@/lib/constants/Colors'
import styled from 'styled-components'

export const AuthModuleStyled = styled.div`
	padding-top: 80px;
	min-height: 100vh;

	position: relative;
	overflow: hidden;

	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: radial-gradient(
				circle at 20% 80%,
				rgba(255, 255, 255, 0.1) 0%,
				transparent 50%
			),
			radial-gradient(
				circle at 80% 20%,
				rgba(255, 255, 255, 0.08) 0%,
				transparent 50%
			),
			radial-gradient(
				circle at 40% 40%,
				rgba(255, 255, 255, 0.05) 0%,
				transparent 50%
			);
	}
`

export const DecorativeElements = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	pointer-events: none;
	z-index: 1;
`

export const FloatingOrb = styled.div`
	position: absolute;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.1);
	backdrop-filter: blur(10px);
	border: 1px solid rgba(255, 255, 255, 0.2);
	animation: float 6s ease-in-out infinite;

	&.orb-1 {
		width: 120px;
		height: 120px;
		top: 15%;
		left: 10%;
		animation-delay: 0s;
	}

	&.orb-2 {
		width: 80px;
		height: 80px;
		top: 25%;
		right: 15%;
		animation-delay: 2s;
	}

	&.orb-3 {
		width: 60px;
		height: 60px;
		bottom: 20%;
		left: 20%;
		animation-delay: 4s;
	}

	@keyframes float {
		0%,
		100% {
			transform: translateY(0px) rotate(0deg);
		}
		50% {
			transform: translateY(-20px) rotate(180deg);
		}
	}
`

export const ParticleField = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-image: radial-gradient(
			circle at 25% 25%,
			rgba(255, 255, 255, 0.1) 1px,
			transparent 1px
		),
		radial-gradient(
			circle at 75% 75%,
			rgba(255, 255, 255, 0.08) 1px,
			transparent 1px
		);
	background-size: 50px 50px, 30px 30px;
	animation: particleMove 20s linear infinite;

	@keyframes particleMove {
		0% {
			transform: translate(0, 0);
		}
		100% {
			transform: translate(-50px, -50px);
		}
	}
`

export const AuthModuleContent = styled.div`
	position: relative;
	z-index: 2;
	max-width: 1200px;
	margin: 0 auto;
	padding: 0 20px;
`

export const HeroSection = styled.div`
	overflow: hidden;
	text-align: center;
	margin-bottom: 80px;
	padding: 60px 0;
	background: rgba(255, 255, 255, 0.95);
	backdrop-filter: blur(20px);
	border-radius: 30px;
	border: 1px solid rgba(255, 255, 255, 0.2);
	box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
	animation: slideInUp 1s ease-out;

	@keyframes slideInUp {
		from {
			opacity: 0;
			transform: translateY(50px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
`

export const AuthModuleTitle = styled.h1`
	font-size: 3.5rem;
	font-weight: 700;
	margin-bottom: 30px;
	color: #2d3748;
	text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
	line-height: 1.2;

	span {
		background: linear-gradient(45deg, #00c3ff, #4e7aff);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		position: relative;
		line-height: 1.3;
		display: block;
		width: 100%;

		&::after {
			content: '';
			position: absolute;
			bottom: -5px;
			left: 0;
			width: 100%;
			height: 3px;
			background: linear-gradient(45deg, #00c3ff, #4e7aff);
			border-radius: 2px;
			animation: expandWidth 1s ease-out 0.5s both;
		}
	}

	@keyframes expandWidth {
		from {
			width: 0;
		}
		to {
			width: 100%;
		}
	}

	@media (max-width: 768px) {
		font-size: 2.5rem;
	}
`

export const TelegramIframeButton = styled.div`
	margin: 40px 0;
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: 60px;
	animation: bounceIn 0.8s ease-out 0.5s both;

	@keyframes bounceIn {
		0% {
			opacity: 0;
			transform: scale(0.3);
		}
		50% {
			opacity: 1;
			transform: scale(1.05);
		}
		70% {
			transform: scale(0.9);
		}
		100% {
			opacity: 1;
			transform: scale(1);
		}
	}
`

export const AuthModuleHelpText = styled.p`
	font-size: 1rem;
	line-height: 1.6;
	color: #4a5568;
	max-width: 600px;
	margin: 0 auto;
	font-weight: 400;
	text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);

	span {
		font-size: 1.2rem;
		color: ${Colors.Main.telegram};
	}
`

export const FeaturesGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
	gap: 30px;
	margin-top: 60px;
`

export const FeatureCard = styled.div`
	background: rgba(255, 255, 255, 0.95);
	backdrop-filter: blur(20px);
	border-radius: 25px;
	padding: 40px 30px;
	text-align: center;
	box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
	border: 1px solid rgba(255, 255, 255, 0.3);
	transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	position: relative;
	overflow: hidden;
	animation: slideInUp 0.8s ease-out;

	&:nth-child(1) {
		animation-delay: 0.1s;
	}
	&:nth-child(2) {
		animation-delay: 0.2s;
	}
	&:nth-child(3) {
		animation-delay: 0.3s;
	}
	&:nth-child(4) {
		animation-delay: 0.4s;
	}

	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(
			90deg,
			transparent,
			rgba(255, 255, 255, 0.4),
			transparent
		);
		transition: left 0.6s;
	}

	&:hover {
		transform: translateY(-15px) scale(1.03);
		box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
		border-color: rgba(102, 126, 234, 0.5);

		&::before {
			left: 100%;
		}

		.icon {
			transform: scale(1.1) rotate(5deg);
		}
	}

	.icon {
		font-size: 3rem;
		margin-bottom: 20px;
		display: block;
		transition: all 0.3s ease;
	}

	h3 {
		font-size: 1.4rem;
		font-weight: 600;
		color: #2d3748;
		margin-bottom: 15px;
		font-family: var(--font-inter), sans-serif;
	}

	p {
		font-size: 1rem;
		line-height: 1.6;
		color: #4a5568;
		margin: 0;
		font-family: var(--font-inter), sans-serif;
	}

	@media (max-width: 768px) {
		padding: 30px 20px;

		.icon {
			font-size: 2.5rem;
		}

		h3 {
			font-size: 1.2rem;
		}

		p {
			font-size: 0.9rem;
		}
	}
`
