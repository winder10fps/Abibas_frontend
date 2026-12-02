import { api } from "@/shared/api"

type ResendCodeRequest = {
  email: string
}

type ResendCodeResponse = {
  message: string
}

export const resendCodeRequest = async (data: ResendCodeRequest): Promise<ResendCodeResponse> => {
  const response = await api.post('/auth/register/resend', data)
  return response.data
}