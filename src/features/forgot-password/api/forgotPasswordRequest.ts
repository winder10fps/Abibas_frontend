import { api } from "@/shared/api"

type ForgotPasswordRequrest = {
  email: string
}

export const forgotPasswordRequest = async (data: ForgotPasswordRequrest): Promise<string> => {
  const response = await api.post('/auth/forgot-password', data)

  return response.data
}