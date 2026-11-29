import { api } from "@/shared/api"

type ResetPasswordRequest = {
  resetToken: string,
  newPassword: string,
  confirmPassword: string
}

type ResetPasswordResponse = {
  accessTokenResponse: string,
  refreshToken: string,
  message: string
}


export const resetPasswordRequest = async (data: ResetPasswordRequest): Promise<ResetPasswordResponse> => {
  const response = await api.patch('/auth/reset-password', data)
  return response.data
}