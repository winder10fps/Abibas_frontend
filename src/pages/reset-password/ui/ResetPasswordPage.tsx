import { useAuth } from "@/entities/session"
import { ResetPasswordForm } from "@/features/reset-password"
import { AuthLayout, CustomLink, Text } from "@/shared/ui"
import { Navigate, useSearchParams } from "react-router-dom"

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams()

  const { isAuth } = useAuth()
  if (isAuth) {
    return <Navigate to={'/profile'} replace />
  }

  const resetToken = searchParams.get('token')
  if (!resetToken) {
    return <Navigate to={'/login'} replace />
  }

  return (
    <div className="auth-page">
      <AuthLayout
        heading="СБРОС. ПЕРЕФОКУС."
        subheading="ВОССТАНОВЛЕНИЕ"
        caption='Придумайте новый надежный пароль.'
      >
        <ResetPasswordForm resetToken={resetToken} />
        <Text color="foreground" size="mini">
          Нужна помощь? support@abibas.com
        </Text>
      </AuthLayout>
      <Text color="foreground" size="default" className="login-page_link">
        Вспомнили?
        <CustomLink to="/login"> Вернуться к входу →</CustomLink>
      </Text>
    </div>
  )
}