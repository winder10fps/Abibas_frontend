import { api } from "@/shared/api"

type VerifyEmailRequest = {
  email: string,
  verificationCode: string
}

type VerifyEmailResponse = {
  accessTokenResponse: string,
  refreshToken: string,
  message: string
}


export const varifyEmailRequest = async (data: VerifyEmailRequest): Promise<VerifyEmailResponse> => {
  const response = await api.post('/auth/register/complete', data)

  return response.data
} 
