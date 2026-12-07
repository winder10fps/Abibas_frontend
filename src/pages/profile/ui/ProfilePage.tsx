import { useAuth } from "@/entities/session"
import { SepparatorLine, Text } from "@/shared/ui"
import { ProfileSidebar } from "./ProfileSidebar/ProfileSidebar"
import { OrdersHistory } from "./OrdersHistory/OrdersHistory"
import { UserInfo } from "./UserInfo/UserInfo"
import './ProfilePage.css'

export const ProfilePage = () => {
  const { user } = useAuth()

  return (
    <div className="page profile-page">
      <Text className="page-heading">{user?.firstName}, СДЕЛАЙ СЕБЯ САМ. </Text>
      <div className="progile-page-content">
        <ProfileSidebar />
        <div className="profile-page__info">
          <OrdersHistory />
          <SepparatorLine />
          <UserInfo />
        </div>
      </div>
    </div>
  )
}