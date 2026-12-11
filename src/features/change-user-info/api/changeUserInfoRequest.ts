import { api } from "@/shared/api"

type ChangeUserInfoRequest = {
    firstName: string,
    lastName: string,
    email: string,
    phoneNum: string,
}

type ChangeUserInfoResponse = {
    message: string,
    requiresLogin: boolean
}

export const changeUserInfoRequest = async (data: ChangeUserInfoRequest): Promise<ChangeUserInfoResponse> => {
    const response = await api.put('/profile/edit', data)
    return response.data
}