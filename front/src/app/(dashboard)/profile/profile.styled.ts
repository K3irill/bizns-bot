import styled from 'styled-components'

export const ProfileContainer = styled.div`
	max-width: 800px;
	margin: 0 auto;
`

export const ProfileHeader = styled.div`
	margin-bottom: 40px;
`

export const ProfileTitle = styled.h1`
	font-size: 2.5rem;
	font-weight: 700;
	color: #2d3748;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const ProfileSubtitle = styled.p`
	font-size: 1.1rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const ProfileContent = styled.div`
	display: grid;
	gap: 40px;
`

export const ProfileSection = styled.div`
	background: white;
	padding: 30px;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
`

export const SectionTitle = styled.h2`
	font-size: 1.5rem;
	font-weight: 600;
	color: #2d3748;
	margin-bottom: 24px;
	font-family: var(--font-inter), sans-serif;
`

export const ProfileForm = styled.form`
	display: grid;
	gap: 20px;
`

export const FormGroup = styled.div`
	display: grid;
	gap: 8px;
`

export const FormLabel = styled.label`
	font-size: 14px;
	font-weight: 500;
	color: #4a5568;
	font-family: var(--font-inter), sans-serif;
`

export const FormInput = styled.input`
	padding: 12px 16px;
	border: 1px solid #e2e8f0;
	border-radius: 8px;
	font-size: 14px;
	font-family: var(--font-inter), sans-serif;
	background: #9ad2f0;
	color: #000;

	&:focus {
		outline: none;
		border-color: #4299e1;
		box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
	}
`

export const SaveButton = styled.button`
	background: #4299e1;
	color: white;
	padding: 12px 24px;
	border: none;
	border-radius: 8px;
	font-size: 14px;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;
	justify-self: start;

	&:hover {
		background: #3182ce;
	}
`

export const SubscriptionCard = styled.div`
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	color: white;
	padding: 30px;
	border-radius: 12px;
`

export const SubscriptionTitle = styled.h3`
	font-size: 1.3rem;
	font-weight: 600;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const SubscriptionStatus = styled.div`
	display: inline-block;
	background: rgba(255, 255, 255, 0.2);
	padding: 4px 12px;
	border-radius: 20px;
	font-size: 12px;
	font-weight: 500;
	margin-bottom: 20px;
	font-family: var(--font-inter), sans-serif;
`

export const SubscriptionFeatures = styled.div`
	margin-bottom: 24px;
`

export const SubscriptionFeature = styled.div`
	font-size: 14px;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const UpgradeButton = styled.button`
	background: rgba(255, 255, 255, 0.2);
	color: white;
	padding: 12px 24px;
	border: 1px solid rgba(255, 255, 255, 0.3);
	border-radius: 8px;
	font-size: 14px;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;

	&:hover {
		background: rgba(255, 255, 255, 0.3);
	}
`
