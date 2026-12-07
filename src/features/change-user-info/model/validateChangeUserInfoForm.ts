import { validateField } from "@/shared/lib"

export type ChangeUserInfoErrors = {
    firstName?: string,
    lastName?: string,
    email?: string,
    phoneNum?: string,
}

export const validateChangeUserInfoForm = (
    firstName: string,
    lastName: string,
    email: string,
    phoneNum: string
) => {
    const errors: ChangeUserInfoErrors = {}

    const firstNameError = validateField('name', firstName)
    if (firstNameError) errors.firstName = firstNameError

    const lastNameError = validateField('name', lastName)
    if (lastNameError) errors.lastName = lastNameError

    const emailError = validateField('email', email)
    if (emailError) errors.email = emailError

    const phoneError = validateField('phone', phoneNum)
    if (phoneError) errors.phoneNum = phoneError

    return errors
}