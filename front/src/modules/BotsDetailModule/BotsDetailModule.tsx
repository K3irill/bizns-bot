import React from 'react'

interface BotsDetailModuleInterface {
	botId: string
}

const BotsDetailModule = ({ botId }: BotsDetailModuleInterface) => {
	return <div>BotsDetailModule {botId}</div>
}

export default BotsDetailModule
