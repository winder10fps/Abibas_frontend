import { useAuth } from '@/entities/session'
import { Button, Text, VerifyCodeInput } from '@/shared/ui'
import { useEffect, useState, type SubmitEvent } from 'react'
import { varifyEmailRequest } from '../api/verifyEmailRequest'
import { useNavigate } from 'react-router-dom'
import { isAxiosError } from 'axios'
import './VerifyEmailCode.css'
import { resendCodeRequest } from '../api/resendCodeRequest'
import { ROUTES } from '@/shared/constans'

type VerifyEmailFormProps = {
  email: string
}

export const VerifyEmailForm = ({ email }: VerifyEmailFormProps) => {
  const [verificationCode, setVerificationCode] = useState('')
  const { loginUser } = useAuth()
  const navigate = useNavigate()

  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleVerifySubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const { accessTokenResponse, refreshToken } = await varifyEmailRequest({ email, verificationCode })
      loginUser(accessTokenResponse, refreshToken, false)
      navigate(ROUTES.PROFILE)
    }
    catch (httpError) {
      setVerificationCode('')
      if (isAxiosError(httpError)) {
        const errorStatus = httpError.response?.status
        if (errorStatus === 400)
          setFormError('Неверный код подтверждения')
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

  // отправка кода повторно
  const RESEND_TIMEOUT_SECONDS = 60
  const [resendSeconds, setResendSeconds] = useState(RESEND_TIMEOUT_SECONDS)

  useEffect(() => {
    if (resendSeconds < 1) return

    const resendTimer = setInterval(() => {
      setResendSeconds((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(resendTimer)
  }, [resendSeconds])

  const handleResendCode = async () => {
    setResendSeconds(RESEND_TIMEOUT_SECONDS)
    try {
      await resendCodeRequest({ email })
    }
    catch {
      setFormError('Непредвиденная ошибка. Попробуйте ещё раз')
    }
  }

  return (
    <form
      className='auth-form'
      onSubmit={handleVerifySubmit}
      onChange={() => setFormError('')}
    >
      {formError &&
        <Text color='accent'>{formError}</Text>}
      <VerifyCodeInput
        length={6}
        value={verificationCode}
        onChange={setVerificationCode}
      />
      <Text size='micro' color='foreground'>
        Срок действия кода истекает через 10 минут. Оставьте эту страницу открытой.
      </Text>
      <Button
        type='submit'
        variant='primary'
        disabled={isSubmitting}
      >
        Подтвердить →
      </Button>

      <div className="resend-verify-code">
        <Text size='mini' color='foreground'>Не получили код?</Text>
        {resendSeconds > 0 ?
          <Text size='mini' color='foreground'>
            Отправить повторно через {resendSeconds} с.
          </Text>
          :
          <Button
            variant='text'
            type='button'
            onClick={handleResendCode}
          >
            Отправить код повторно
          </Button>
        }
      </div>
    </form>
  )
}