'use client'
import React from 'react'
import { AuthModuleErrRefreshStyled } from './styled'

const AuthModuleErrorRefresh = () => {
	function makeRefresh() {
		window.location.reload()
	}

	return (
		<AuthModuleErrRefreshStyled>
			<p>Ошибка</p>
			<button onClick={makeRefresh}>Попробовать снова</button>
		</AuthModuleErrRefreshStyled>
	)
}

export default AuthModuleErrorRefresh
