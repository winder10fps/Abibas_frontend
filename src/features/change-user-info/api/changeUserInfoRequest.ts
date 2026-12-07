import { api } from "@/shared/api"

type ChangeUserInfoRequest = {
    firstName: string,
    lastName: string,
    email: string,
    phoneNum: string,
}


export const changeUserInfoRequest = async (data: ChangeUserInfoRequest): Promise<void> => {
    await api.put('/profile/edit', data)
}