import { LoaderCircle, LoaderContainer, LoaderWrapper } from './styled'

interface LoaderInterface {
	withContainer?: boolean
}

const Loader: React.FC<LoaderInterface> = ({ withContainer }) =>
	withContainer ? (
		<LoaderContainer>
			<LoaderWrapper>
				<LoaderCircle />
			</LoaderWrapper>
		</LoaderContainer>
	) : (
		<LoaderWrapper>
			<LoaderCircle />
		</LoaderWrapper>
	)

export default Loader
