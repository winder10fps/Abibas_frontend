import { useAuth } from '@/entities/session'
import { AUTH_ROUTES } from '@/shared/constans'
import { Navigate, Outlet, useLocation } from 'react-router-dom'


export const ProtectedRouter = () => {
  const { isAuth } = useAuth()
  const location = useLocation()

  if (!isAuth) {
    return <Navigate
      to={AUTH_ROUTES.LOGIN}
      state={{ from: location }}
      replace
    />
  }

  return (
    <Outlet />
  )
}

export default ProtectedRouter