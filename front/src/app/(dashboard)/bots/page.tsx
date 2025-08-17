import BotsModule from '@/modules/BotsModule/BotsModule'

interface BotsPageInterface {
	searchParams: { [key: string]: string | string[] | undefined }
}

async function BotsPage({ searchParams }: BotsPageInterface) {
	const templateId = searchParams['create-templateId'] as string | undefined

	return <BotsModule templateId={templateId} />
}

export default BotsPage
