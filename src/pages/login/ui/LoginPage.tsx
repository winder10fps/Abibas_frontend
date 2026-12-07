import { LoginForm } from "@/features/auth-by-login"
import { AuthLayout, CustomLink, Text } from "@/shared/ui"
import { Navigate } from "react-router-dom"
import { useAuth } from "@/entities/session"
import { AUTH_ROUTES, ROUTES } from "@/shared/constans"

export const LoginPage = () => {
  const { isAuth } = useAuth()
  if (isAuth) {
    return <Navigate to={ROUTES.PROFILE} replace />
  }

  return (
    <div className="auth-page">
      <AuthLayout
        heading="ДОБРО ПОЖАЛОВАТЬ."
        subheading="ВХОД"
        caption="Ваша сессия начинается здесь. Войдите в свою учетную запись."
      >
        <LoginForm />
      </AuthLayout>
      <Text color="foreground" size="default" className="login-page_link">
        Впервые тут?
        <CustomLink to={AUTH_ROUTES.REGISTER}> Создайте учетную запись →</CustomLink>
      </Text>
    </div>
  )
}