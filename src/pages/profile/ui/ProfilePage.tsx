import { useAuth } from "@/entities/session"

export const ProfilePage = () => {
  const { user } = useAuth()

  return (
    <div>
      <div>{user?.firstName}</div>
      <div>{user?.lastName}</div>
      <div>{user?.email}</div>
      <div>{user?.phoneNum}</div>
    </div>
  )
}