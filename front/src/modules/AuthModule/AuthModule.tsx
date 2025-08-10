'use client'

import React, { useEffect, useState } from 'react'
import useTelegramAuth from './hooks/useTelegramAuthWidget'

import {
	AuthModuleStyled,
	TelegramIframeButton,
	AuthModuleContent,
	AuthModuleColumn,
	AuthModuleTitle,
	AuthModuleHelpText,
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
			<Container>
				<AuthModuleContent>
					<AuthModuleColumn>
						{error ? (
							<AuthModuleErrorRefresh />
						) : (
							<>
								{iframeLoaded && (
									<AuthModuleTitle>
										Вход через <span>Telegram</span>
									</AuthModuleTitle>
								)}

								{(!iframeLoaded || isLoading) && <Loader withContainer />}

								<TelegramIframeButton id='telegram-login-container'></TelegramIframeButton>

								{iframeLoaded && (
									<AuthModuleHelpText>
										Войдите, чтобы получить доступ к персональным данным и
										управлению шаблонами
									</AuthModuleHelpText>
								)}
							</>
						)}
					</AuthModuleColumn>
					<AuthModuleColumn isWidget></AuthModuleColumn>
				</AuthModuleContent>
			</Container>
		</AuthModuleStyled>
	)
}

export default AuthModule
