import { useRef, useState } from 'react';
import './Header.css'
import { IconRouterLink, Logo, RouterLink, SearchInput } from '@/shared/ui'
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/constans';

export const Header = () => {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate()

  const handleSearch = () => {
    const trimmedQuery = searchQuery.trim()
    if (!trimmedQuery) return

    navigate(ROUTES.CATALOG_SEARCH(trimmedQuery))
    console.log(searchQuery);
  }

  return (
    <header className="header">
      <Logo />
      <nav className="header-nav">
        <RouterLink to={ROUTES.HOME}>Главная</RouterLink>
        <RouterLink to={ROUTES.CATALOG}>Каталог</RouterLink>
        <RouterLink to={ROUTES.APPROACH}>Наш подход</RouterLink>
      </nav>

      <SearchInput
        ref={searchInputRef}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onClear={() => setSearchQuery('')}
        onSubmit={handleSearch}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleSearch()
          }
        }}
      />

      <nav className='header-nav-icons'>
        <IconRouterLink to={ROUTES.CART} iconPath='/icons/cart.svg' alt='🛒' />
        <IconRouterLink to={ROUTES.PROFILE} iconPath='/icons/profile.svg' alt='👤' />
      </nav>
    </header>
  )
}