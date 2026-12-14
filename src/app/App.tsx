import './styles/reset.css'
import './styles/globals.css'
import './styles/variables.css'
import { AuthProvider } from '@/entities/session'
import { StrictMode } from 'react'
import { AppRouter } from './router'
import { SearchProvider } from '@/features/search'

function App() {
  return (
    <StrictMode>
      <AuthProvider>
        <SearchProvider>
          <AppRouter />
        </SearchProvider>
      </AuthProvider>
    </StrictMode>
  )
}

export default App
