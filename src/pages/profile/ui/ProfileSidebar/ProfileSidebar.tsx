import { useAuth } from "@/entities/session"
import { ConfirmModal, SepparatorLine, Text } from "@/shared/ui"
import './ProfileSidebar.css'
import { convartDate } from "@/shared/lib"
import { useState } from "react"

export const ProfileSidebar = () => {
    const { user, logout } = useAuth()
    const [isModalOpen, setIsModalOpen] = useState(false)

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
            <button className="logout-button" onClick={() => setIsModalOpen(true)} >
                <img src="/icons/logout.svg" alt="<" />
                <Text
                    className="logout-button__text"
                    size="default"
                    color="foreground"
                >
                    выход
                </Text>
            </button>
            <ConfirmModal
                message="Вы уверены, что хотите выйти?"
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={logout}
            />
        </aside>
    )
}