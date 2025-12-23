import { useAuth } from './context/AuthContext'
import { AuthScreen } from './components/AuthScreen'
import { Dashboard } from './components/Dashboard'

function App() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <AuthScreen />
  }

  return <Dashboard />
}

export default App