import './styles/reset.css'
import './styles/globals.css'
import './styles/variables.css'
import { AuthProvider } from '@/entities/session'
import { StrictMode } from 'react'
import { AppRouter } from './router'

function App() {
  return (
    <StrictMode>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </StrictMode>
  )
}

export default App
