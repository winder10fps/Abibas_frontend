import { Button, Input, Modal, Text } from "@/shared/ui"
import './ChangeUserInfoForm.css'
import { validateChangeUserInfoForm, type ChangeUserInfoErrors } from "../model/validateChangeUserInfoForm"
import { useState, type SubmitEvent } from "react"
import { useAuth } from "@/entities/session"
import { changeUserInfoRequest } from "../api/changeUserInfoRequest"
import axios from "axios"


export const ChangeUserInfoForm = () => {
    const { user, updateUser, logout } = useAuth()

    const [errors, setErrors] = useState<ChangeUserInfoErrors>({})
    const [formError, setFormError] = useState<string | null>(null)

    const [isSubmitting, setIsSubmitting] = useState(false)

    const [prevUser, setPrevUser] = useState(user)
    const [firstName, setFirstName] = useState(user?.firstName ?? '')
    const [lastName, setLastName] = useState(user?.lastName ?? '')
    const [email, setEmail] = useState(user?.email ?? '')
    const [phoneNum, setPhoneNum] = useState(user?.phoneNum ?? '')


    const [modalState, setModalState] = useState({
        isOpen: false,
        message: '',
        shouldLogout: false
    })

    if (user !== prevUser) {
        setPrevUser(user)
        setFirstName(user?.firstName ?? '')
        setLastName(user?.lastName ?? '')
        setEmail(user?.email ?? '')
        setPhoneNum(user?.phoneNum ?? '')
    }

    const setDefaultInputs = () => {
        if (user) {
            setFirstName(user.firstName)
            setLastName(user.lastName)
            setEmail(user.email)
            setPhoneNum(user.phoneNum)
        }
    }


    const handleModalClose = () => {
        const shouldLogout = modalState.shouldLogout
        setModalState({
            isOpen: false,
            message: '',
            shouldLogout: false
        })

        if (shouldLogout) logout()
    }

    const handleChangeUserInfoFormSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formErrors = validateChangeUserInfoForm(
            firstName,
            lastName,
            email,
            phoneNum,
        )
        setErrors(formErrors)
        if (Object.keys(formErrors).length > 0) {
            return
        }

        setIsSubmitting(true)
        try {
            const { message, requiresLogin } = await changeUserInfoRequest({
                firstName,
                lastName,
                email,
                phoneNum
            })
            updateUser()
            setModalState({
                isOpen: true,
                message: message,
                shouldLogout: requiresLogin
            })
        }
        catch (httpError) {
            setDefaultInputs()
            if (axios.isAxiosError(httpError)) {
                const errorData = httpError.response?.data
                if (errorData)
                    setFormError(errorData)
                else {
                    setFormError('Ошибка, попробуйте снова')
                }
            } else {
                setFormError('Произошла неизвестная ошибка')
            }
        }
        finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form
            className="change-user-info-form"
            onSubmit={handleChangeUserInfoFormSubmit}
        >
            {formError &&
                <Text color='accent' size='mini' className='form-error-text'>{formError}</Text>
            }
            <div className="change-user-info-form__inputs">
                <Input
                    id="profile-first-name"
                    label="Имя"
                    type='text'
                    value={firstName}
                    onChange={(e) => {
                        setErrors((prev) => ({ ...prev, firstName: undefined }))
                        setFirstName(e.target.value)
                    }}
                    errorMessage={errors.firstName}
                />
                <Input
                    id="profile-last-name"
                    label="Фамилия"
                    type='text'
                    value={lastName}
                    onChange={(e) => {
                        setErrors((prev) => ({ ...prev, lastName: undefined }))
                        setLastName(e.target.value)
                    }}
                    errorMessage={errors.lastName}
                />
                <Input
                    id="profile-email"
                    label="Адрес электронной почты"
                    type='email'
                    value={email}
                    onChange={(e) => {
                        setErrors((prev) => ({ ...prev, email: undefined }))
                        setEmail(e.target.value)
                    }}
                    errorMessage={errors.email}
                />
                <Input
                    id="profile-phone"
                    label="Номер телефона"
                    type='text'
                    value={phoneNum}
                    onChange={(e) => {
                        setErrors((prev) => ({ ...prev, phoneNum: undefined }))
                        setPhoneNum(e.target.value)
                    }}
                    errorMessage={errors.phoneNum}
                />
            </div>
            <div className="change-user-info-form__bottom">
                <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                >
                    Сохраните изменения
                </Button>
                <Text size="mini" color="foreground">
                    Изменения вступят в силу только для следующих заказов.
                </Text>
            </div>
            <Modal
                title="Уведомление"
                subtitle={modalState.message}
                isOpen={modalState.isOpen}
                onClose={handleModalClose}
            >
                <div className="change-user-info-form__modal-buttons">
                    <Button
                        type="button"
                        variant="primary"
                        onClick={handleModalClose}
                    >
                        ОК
                    </Button>
                </div>
            </Modal>
        </form>
    )
}