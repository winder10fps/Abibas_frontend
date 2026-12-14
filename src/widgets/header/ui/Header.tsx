import { useRef } from 'react';
import './Header.css'
import { IconRouterLink, Logo, RouterLink } from '@/shared/ui'
import { ROUTES } from '@/shared/constans';
import { SearchInput, useSearch } from '@/features/search';

export const Header = () => {
  const searchInputRef = useRef<HTMLInputElement>(null)

  const { search, setSearch } = useSearch()

  return (
    <header className="header">
      <div className='header__inner'>
        <Logo />
        <nav className="header-nav">
          <RouterLink to={ROUTES.HOME}>Главная</RouterLink>
          <RouterLink to={ROUTES.CATALOG}>Каталог</RouterLink>
          <RouterLink to={ROUTES.APPROACH}>Наш подход</RouterLink>
        </nav>
  
        <SearchInput
          ref={searchInputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
        />
  
        <nav className='header-nav-icons'>
          <IconRouterLink to={ROUTES.CART} iconPath='/icons/cart.svg' alt='🛒' />
          <IconRouterLink to={ROUTES.PROFILE} iconPath='/icons/profile.svg' alt='👤' />
        </nav>
      </div>
    </header>
  )
}