import { Outlet } from 'react-router-dom'
import './Layout.css'
import { Header } from '@/widgets/header'
import { Footer } from '@/widgets/footer'
import { ToTopButton } from '@/shared/ui'

export const Layout = () => {
  return (
    <div className='layout'>
      <Header />
      <main className="layout-content">
        <Outlet />
      </main>
      <Footer />
      <ToTopButton/>
    </div>
  )
}