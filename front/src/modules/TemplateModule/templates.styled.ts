import styled from 'styled-components'

interface FilterButtonProps {
	$isActive: boolean
}

interface ActionButtonProps {
	$variant: 'primary' | 'secondary'
}

interface CategoryBadgeProps {
	$category: string
}

export const TemplatesContainer = styled.div`
	max-width: 1200px;
	margin: 0 auto;
`

export const TemplatesHeader = styled.div`
	margin-bottom: 40px;
`

export const TemplatesTitle = styled.h1`
	font-size: 2.5rem;
	font-weight: 700;
	color: #2d3748;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const TemplatesSubtitle = styled.p`
	font-size: 1.1rem;
	color: #718096;
	font-family: var(--font-inter), sans-serif;
`

export const FiltersBar = styled.div`
	display: flex;
	gap: 12px;
	margin-bottom: 40px;
	flex-wrap: wrap;
`

export const FilterButton = styled.button<FilterButtonProps>`
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 10px 16px;
	border: 1px solid #e2e8f0;
	border-radius: 8px;
	background: ${props => (props.$isActive ? '#4299e1' : '#ffffff')};
	color: ${props => (props.$isActive ? '#ffffff' : '#4a5568')};
	font-size: 14px;
	font-weight: 500;
	cursor: pointer;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;

	&:hover {
		background: ${props => (props.$isActive ? '#3182ce' : '#f7fafc')};
		border-color: ${props => (props.$isActive ? '#3182ce' : '#cbd5e0')};
	}

	.icon {
		font-size: 16px;
	}

	.name {
		font-size: 14px;
	}
`

export const TemplatesGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
	gap: 30px;
`

export const TemplateCard = styled.div`
	background: #ffffff;
	border-radius: 12px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	border: 1px solid #e2e8f0;
	overflow: hidden;
	transition: transform 0.2s ease, box-shadow 0.2s ease;

	&:hover {
		transform: translateY(-4px);
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
	}
`

export const TemplateImage = styled.div<{ category?: string }>`
	position: relative;
	height: 200px;
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

	${p =>
		p.category === 'shop'
			? `background: linear-gradient(135deg, #66eac5 0%, #9c3baf 100%);`
			: p.category === 'booking'
			? `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`
			: p.category === 'support'
			? `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`
			: p.category === 'survey'
			? `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`
			: `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`}

	.placeholder {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;

		.icon {
			font-size: 4rem;
			opacity: 0.8;
		}
	}
`

export const CategoryBadge = styled.div<CategoryBadgeProps>`
	position: absolute;
	top: 12px;
	right: 12px;
	padding: 4px 12px;
	border-radius: 20px;
	font-size: 12px;
	font-weight: 500;
	background: rgba(255, 255, 255, 0.9);
	color: #2d3748;
	font-family: var(--font-inter), sans-serif;
`

export const TemplateContent = styled.div`
	padding: 24px;
`

export const TemplateTitle = styled.h3`
	font-size: 1.3rem;
	font-weight: 600;
	color: #2d3748;
	margin-bottom: 8px;
	font-family: var(--font-inter), sans-serif;
`

export const TemplateDescription = styled.p`
	font-size: 0.9rem;
	color: #718096;
	line-height: 1.5;
	margin-bottom: 16px;
	font-family: var(--font-inter), sans-serif;
`

export const TemplateFeatures = styled.div`
	margin-bottom: 20px;
`

export const TemplateFeature = styled.div`
	font-size: 0.85rem;
	color: #4a5568;
	margin-bottom: 4px;
	font-family: var(--font-inter), sans-serif;
`

export const TemplatePrice = styled.div`
	font-size: 1.2rem;
	font-weight: 600;
	color: #2d3748;
	margin-bottom: 20px;
	font-family: var(--font-inter), sans-serif;
`

export const TemplateActions = styled.div`
	display: flex;
	gap: 12px;
`

export const ActionButton = styled.a<ActionButtonProps>`
	padding: 10px 16px;
	border-radius: 8px;
	font-size: 14px;
	font-weight: 500;
	text-decoration: none;
	transition: all 0.2s ease;
	font-family: var(--font-inter), sans-serif;
	flex: 1;
	cursor: pointer;
	text-align: center;
	a {
		display: inline-block;
	}

	${props =>
		props.$variant === 'primary' &&
		`
		background: #4299e1;
		color: white;

		&:hover {
			background: #3182ce;
		}
	`}

	${props =>
		props.$variant === 'secondary' &&
		`
		background: #48bb78;
		color: #ffffff;

		&:hover {
			background: #38a169;
		}
	`}
`
