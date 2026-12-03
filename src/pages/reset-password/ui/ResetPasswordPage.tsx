import { useAuth } from "@/entities/session"
import { ResetPasswordForm } from "@/features/reset-password"
import { AUTH_ROUTES, ROUTES } from "@/shared/constans"
import { AuthLayout, CustomLink, Text } from "@/shared/ui"
import { Navigate, useSearchParams } from "react-router-dom"

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams()

  const { isAuth } = useAuth()
  if (isAuth) {
    return <Navigate to={ROUTES.PROFILE} replace />
  }

  const resetToken = searchParams.get('token')
  if (!resetToken) {
    return <Navigate to={AUTH_ROUTES.LOGIN} replace />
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
        <CustomLink to={AUTH_ROUTES.LOGIN}> Вернуться к входу →</CustomLink>
      </Text>
    </div>
  )
}