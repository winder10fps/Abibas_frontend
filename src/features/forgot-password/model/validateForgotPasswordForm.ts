import { validateField } from "@/shared/lib"

export type ForgotPassordErrors = {
  email?: string
}

export const validateForgotPasswordForm = (email: string) => {
  const errors: ForgotPassordErrors = {}

  const emailError = validateField('email', email)
  if (emailError) errors.email = emailError

  return errors
}