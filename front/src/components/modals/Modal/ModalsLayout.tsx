import React from 'react'
import { CreateBotModal } from '../CreateBotModal/CreateBotModal'
import { ConnectBotModal } from '../ConnectBotModal/ConnectBotModal'
import { DeleteBotModal } from '../DeleteBotModal/DeleteBotModal'

const ModalsLayout = () => {
	return (
		<>
			<CreateBotModal />
			<ConnectBotModal />
			<DeleteBotModal />
		</>
	)
}

export default ModalsLayout
