import BotsModule from '@/modules/BotsModule/BotsModule'

async function BotsPage({
	searchParams,
}: {
	searchParams: { [key: string]: string | string[] | undefined }
}) {
	const templateId = searchParams['create-templateId'] as string | undefined

	return <BotsModule templateId={templateId} />
}

export default BotsPage
