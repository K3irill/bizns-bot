'use client'

import React from 'react'
import {
	ProfileContainer,
	ProfileHeader,
	ProfileTitle,
	ProfileSubtitle,
	ProfileContent,
	ProfileSection,
	SectionTitle,
	ProfileForm,
	FormGroup,
	FormLabel,
	FormInput,
	SaveButton,
	SubscriptionCard,
	SubscriptionTitle,
	SubscriptionStatus,
	SubscriptionFeatures,
	SubscriptionFeature,
	UpgradeButton,
} from './profile.styled'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'

const ProfilePage: React.FC = () => {
	const { user } = useSelector((state: RootState) => state.user)
	return (
		<ProfileContainer>
			<ProfileHeader>
				<ProfileTitle>Профиль</ProfileTitle>
				<ProfileSubtitle>
					Управляйте настройками аккаунта и подпиской
				</ProfileSubtitle>
			</ProfileHeader>

			<ProfileContent>
				<ProfileSection>
					<SectionTitle>Основная информация</SectionTitle>
					<ProfileForm>
						<FormGroup>
							<FormLabel>Имя</FormLabel>
							<p>
								{user?.firstName} {user?.lastName}
							</p>
						</FormGroup>
						<FormGroup>
							<FormLabel>Username</FormLabel>
							<p>@{user?.username}</p>
						</FormGroup>
						<FormGroup>
							<FormLabel>Email</FormLabel>
							<FormInput type='email' defaultValue='user@example.com' />
						</FormGroup>
						<SaveButton>Сохранить изменения</SaveButton>
					</ProfileForm>
				</ProfileSection>

				<ProfileSection>
					<SectionTitle>Подписка</SectionTitle>
					<SubscriptionCard>
						<SubscriptionTitle>Бесплатный план</SubscriptionTitle>
						<SubscriptionStatus>Активен</SubscriptionStatus>
						<SubscriptionFeatures>
							<SubscriptionFeature>✓ До 3 ботов</SubscriptionFeature>
							<SubscriptionFeature>✓ Базовые шаблоны</SubscriptionFeature>
							<SubscriptionFeature>✓ Поддержка по email</SubscriptionFeature>
							<SubscriptionFeature>✗ Расширенная аналитика</SubscriptionFeature>
							<SubscriptionFeature>
								✗ Приоритетная поддержка
							</SubscriptionFeature>
						</SubscriptionFeatures>
						<UpgradeButton>Улучшить план</UpgradeButton>
					</SubscriptionCard>
				</ProfileSection>
			</ProfileContent>
		</ProfileContainer>
	)
}

export default ProfilePage
