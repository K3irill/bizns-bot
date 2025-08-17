import BotsDetailModule from '@/modules/BotsDetailModule/BotsDetailModule'

interface BotsDetailPageInterface {
	params: { id: string }
	searchParams: { [key: string]: string | string[] | undefined }
}

async function BotsDetailPage({ params }: BotsDetailPageInterface) {
	const botId = params.id

	return <BotsDetailModule botId={botId} />
}

export default BotsDetailPage
