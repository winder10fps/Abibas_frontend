import { validateField } from "@/shared/lib"

export type ResetPasswordErrors = {
  newPassword?: string,
  confirmPassword?: string
}

export const validateResetPasswordForm = (newPassword: string, confirmPassword: string) => {
  const errors: ResetPasswordErrors = {}

  const newPasswordError = validateField('password', newPassword)
  if (newPasswordError) errors.newPassword = newPasswordError

  const confirmPasswordError = validateField('confirmPassword', confirmPassword, newPassword)
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError

  return errors
}