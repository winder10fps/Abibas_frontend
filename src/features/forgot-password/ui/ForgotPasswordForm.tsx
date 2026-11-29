import { Button, Input } from "@/shared/ui"
import { useState, type SubmitEvent } from "react"
import { validateForgotPasswordForm, type ForgotPassordErrors } from "../model/validateForgotPasswordForm"
import { forgotPasswordRequest } from "../api/forgotPasswordRequest"
import { isAxiosError } from "axios"

type ForgotPasswordFormProps = {
  onSuccess: (message: string) => void
}


export const ForgotPasswordForm = ({ onSuccess }: ForgotPasswordFormProps) => {
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<ForgotPassordErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSended, setIsSended] = useState(false)

  const handleForgotRequest = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formErrors = validateForgotPasswordForm(email)
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }

    setIsSubmitting(true)

    try {
      const message = await forgotPasswordRequest({ email })
      onSuccess?.(message || 'Ссылка отправлена на почту')
      setIsSended(true)
    }
    catch (httpError) {
      if (isAxiosError(httpError)) {
        const errorData = httpError.response?.data
        if (errorData)
          setErrors({ email: errorData })
        else {
          setErrors({ email: 'Ошибка, попробуйте снова' })
        }
      }
      else {
        setErrors({ email: 'Непредвиденная ошибка. Попробуйте ещё раз' })
      }
    }
    finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleForgotRequest} className="auth-form">
      <Input
        id="forgot-password-email"
        label="Адрес электронной почты"
        type='email'
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setErrors({})
        }}
        errorMessage={errors.email}
      />
      <Button type="submit" variant="primary" disabled={isSubmitting || isSended}>
        {isSended ? 'Отправлено' : 'Отправить →'}
      </Button>
    </form>
  )
}