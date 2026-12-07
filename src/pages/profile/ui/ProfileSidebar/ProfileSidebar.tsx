import { useAuth } from "@/entities/session"
import { SepparatorLine, Text } from "@/shared/ui"
import './ProfileSidebar.css'
import { convartDate } from "@/shared/lib"

export const ProfileSidebar = () => {
    const { user, logout } = useAuth()

    const handleLogout = () => {
        const accept = confirm('Вы уверены, что хотите выйти?')
        if (accept) logout()
    }

    return (
        <aside className="profile-sidebar">
            <Text size="big">{user?.firstName} {user?.lastName}</Text>
            <Text
                size="mini"
                color="foreground"
                className="profile-sidebar__created"
            >
                Регистрация {convartDate(user?.createdAt)}
            </Text>
            {/* navigation */}
            <SepparatorLine />
            <button className="logout-button" onClick={handleLogout} >
                <img src="/icons/logout.svg" alt="<" />
                <Text
                    className="logout-button__text"
                    size="default"
                    color="foreground"
                >
                    выход
                </Text>
            </button>
        </aside>
    )
}