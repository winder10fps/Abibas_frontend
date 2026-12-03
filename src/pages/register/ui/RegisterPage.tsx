import { useAuth } from "@/entities/session"
import { RegisterForm } from "@/features/register"
import { AUTH_ROUTES, ROUTES } from "@/shared/constans"
import { AuthLayout, CustomLink, Text } from "@/shared/ui"
import { Navigate } from "react-router-dom"


export const RegisterPage = () => {
  const { isAuth } = useAuth()
  if (isAuth) {
    return <Navigate to={ROUTES.PROFILE} replace />
  }

  return (
    <div className="auth-page">
      <AuthLayout
        heading="ПРИСОЕДИНЯЙТЕСЬ К ABIBAS"
        subheading="РЕГИСТРАЦИЯ"
        caption="Один аккаунт. Доступ к заказам и лучшее соответствие вашему распорядку дня."
      >
        <RegisterForm />
      </AuthLayout>
      <Text color="foreground" size="default" className="login-page_link">
        Уже есть аккаунт?
        <CustomLink to={AUTH_ROUTES.LOGIN}> Войти →</CustomLink>
      </Text>
    </div>
  )
}
