import { Navigate, useLocation } from 'react-router-dom'
import { AuthLayout, Text } from '@/shared/ui'
import { VerifyEmailForm } from '@/features/verify-email'
import { AUTH_ROUTES } from '@/shared/constans'

export type VerifyLocationState = {
  email: string
}

export const VerifyPage = () => {
  const location = useLocation()
  const state = (location.state as VerifyLocationState) || {}
  const { email } = state

  if (!email) {
    return <Navigate to={AUTH_ROUTES.REGISTER} />
  }

  return (
    <div className="auth-page">
      <AuthLayout
        heading='СДЕЛАЙ ЭТО ОФИЦИАЛЬНО.'
        subheading='ПОДТВЕРЖДЕНИЕ'
        caption='Введите шестизначный код, отправленный на ваш email, чтобы подтвердить свою учетную запись.'
      >
        <Text size='default'>{email}</Text>
        <VerifyEmailForm email={email} />
      </AuthLayout>
    </div>
  )
}
