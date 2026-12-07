import { Text } from "@/shared/ui"
import './UserInfo.css'
import { ChangeUserInfoForm } from "@/features/change-user-info/ui/ChangeUserInfoForm"

export const UserInfo = () => {
    return (
        <section className='user-info'>
            <h4>ЛИЧНАЯ ИНФОРМАЦИЯ</h4>
            <Text color="foreground">
                Поддерживайте свои данные в актуальном состоянии.
            </Text>
            <ChangeUserInfoForm />
        </section>
    )
}