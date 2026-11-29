import { AuthLayout, CustomLink, Text } from "@/shared/ui"
import { Navigate } from "react-router-dom"
import { useAuth } from "@/entities/session"
import './ForgotPasswordPage.css'
import { ForgotPasswordForm } from "@/features/forgot-password"
import { useState } from "react"

export const ForgotPasswordPage = () => {
  const [caption, setCaption] = useState('Введите адрес электронной почты, привязанный к вашей учетной записи. Мы вышлем вам ссылку для восстановления пароля.')

  const { isAuth } = useAuth()
  if (isAuth) {
    return <Navigate to={'/profile'} replace />
  }


  return (
    <div className="forgot-password-page">
      <AuthLayout
        heading="СБРОС. ПЕРЕФОКУС."
        subheading="ВОССТАНОВЛЕНИЕ"
        caption={caption}
      >
        <ForgotPasswordForm onSuccess={setCaption} />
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