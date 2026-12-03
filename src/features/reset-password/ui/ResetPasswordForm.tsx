import { Button, Input, Text } from '@/shared/ui'
import { useState, type SubmitEvent } from 'react'
import { resetPasswordRequest } from '../api/resetPasswordRequest'
import { isAxiosError } from 'axios'
import { useAuth } from '@/entities/session'
import { useNavigate } from 'react-router-dom'
import { validateResetPasswordForm, type ResetPasswordErrors } from '../model/validateResetPasswordForm'
import { ROUTES } from '@/shared/constans'

type ResetPasswordFormProps = {
  resetToken: string
}

export const ResetPasswordForm = ({ resetToken }: ResetPasswordFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<ResetPasswordErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const { loginUser } = useAuth()
  const navigate = useNavigate()

  const clearInputs = () => {
    setNewPassword('')
    setConfirmPassword('')
  }

  const handleResetRequest = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formErrors = validateResetPasswordForm(
      newPassword,
      confirmPassword
    )
    setErrors(formErrors)
    if (Object.keys(formErrors).length > 0) {
      setIsSubmitting(false)
      return
    }

    setIsSubmitting(true)

    try {
      const { accessTokenResponse, refreshToken } = await resetPasswordRequest({
        resetToken,
        newPassword,
        confirmPassword
      })
      loginUser(accessTokenResponse, refreshToken, false)
      navigate(ROUTES.PROFILE)
    }
    catch (httpError) {
      clearInputs()
      if (isAxiosError(httpError)) {
        const errorData = httpError.response?.data
        if (errorData)
          setFormError(errorData)
        else {
          setFormError('Ошибка, попробуйте снова')
        }
      }
      else {
        setFormError('Непредвиденная ошибка. Попробуйте ещё раз')
      }
    }
    finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleResetRequest} className="auth-form">
      {formError &&
        <Text color='accent' size='micro' className='form-error-text'>{formError}</Text>
      }
      <Input
        id="reset-password-new"
        label="Новый пароль"
        type='password'
        value={newPassword}
        onChange={(e) => {
          setNewPassword(e.target.value)
          setErrors({})
        }}
        errorMessage={errors.newPassword}
      />
      <Input
        id="reset-password-confirm"
        label="Повторите пароль"
        type='password'
        value={confirmPassword}
        onChange={(e) => {
          setConfirmPassword(e.target.value)
          setErrors({})
        }}
        errorMessage={errors.confirmPassword}
      />
      <Button type="submit" variant="primary" disabled={isSubmitting}>
        Отправить →
      </Button>
    </form>
  )
}