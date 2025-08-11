'use client'

import React, { useEffect, useState } from 'react'
import useTelegramAuth from './hooks/useTelegramAuthWidget'

import {
	AuthModuleStyled,
	TelegramIframeButton,
	AuthModuleContent,
	AuthModuleTitle,
	AuthModuleHelpText,
	HeroSection,
	FeaturesGrid,
	FeatureCard,
	DecorativeElements,
	FloatingOrb,
	ParticleField,
} from './styled'
import Container from '@/components/Container/Container'
import Loader from '@/components/ui/Loader/Loader'
import AuthModuleErrorRefresh from './components/AuthModuleErrorRefresh/AuthModuleErrorRefresh'

const AuthModule: React.FC = () => {
	const { error, isLoading } = useTelegramAuth()

	const [iframeLoaded, setIframeLoaded] = useState(false)

	useEffect(() => {
		const container = document.getElementById('telegram-login-container')

		if (!container) return

		const checkIframe = () => {
			if (container.children.length > 0) {
				setIframeLoaded(true)
			} else {
				setIframeLoaded(false)
			}
		}

		checkIframe()

		const observer = new MutationObserver(() => {
			checkIframe()
		})

		observer.observe(container, { childList: true })

		return () => observer.disconnect()
	}, [])

	return (
		<AuthModuleStyled>
			<DecorativeElements>
				<FloatingOrb className='orb-1' />
				<FloatingOrb className='orb-2' />
				<FloatingOrb className='orb-3' />
				<ParticleField />
			</DecorativeElements>

			<Container>
				<AuthModuleContent>
					<HeroSection>
						{error ? (
							<AuthModuleErrorRefresh />
						) : (
							<>
								{iframeLoaded && (
									<AuthModuleTitle>
										Создавайте ботов <span>без программирования</span>
									</AuthModuleTitle>
								)}

								{(!iframeLoaded || isLoading) && <Loader withContainer />}

								<TelegramIframeButton id='telegram-login-container'></TelegramIframeButton>
								<button
									onClick={() =>
										window.onTelegramAuth({
											auth_date: 1754508233,
											first_name: 'Кирилл',
											hash: 'dd03607fa00218599b1c87a02108cf36b4ccbd6d9299205ed6f763bc7dbc8c86',
											id: 1112303359,
											photo_url:
												'https://t.me/i/userpic/320/yHFnR-nhHLI-6f_Vbt5rXhD_X6FAHCfpWCqtK3sXId8.jpg',
											username: 'K3irill',
										})
									}
								>
									войти
								</button>

								{iframeLoaded && (
									<AuthModuleHelpText>
										Войдите через <span>Telegram</span>, чтобы получить доступ к
										персональным данным и управлению шаблонами
									</AuthModuleHelpText>
								)}
							</>
						)}
					</HeroSection>

					<FeaturesGrid>
						<FeatureCard>
							<div className='icon'>🚀</div>
							<h3>Готовые шаблоны</h3>
							<p>Магазины, записи на услуги, поддержка клиентов</p>
						</FeatureCard>
						<FeatureCard>
							<div className='icon'>⚙️</div>
							<h3>Простая настройка</h3>
							<p>Редактируйте тексты, товары и кнопки через веб-интерфейс</p>
						</FeatureCard>
						<FeatureCard>
							<div className='icon'>📱</div>
							<h3>Telegram интеграция</h3>
							<p>Подключите через BotFather и управляйте через наш сервис</p>
						</FeatureCard>
						<FeatureCard>
							<div className='icon'>💼</div>
							<h3>Для бизнеса</h3>
							<p>Автоматизируйте продажи и обслуживание клиентов</p>
						</FeatureCard>
					</FeaturesGrid>
				</AuthModuleContent>
			</Container>
		</AuthModuleStyled>
	)
}

export default AuthModule
