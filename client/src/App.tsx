import { useTheme } from './context/ThemeContext'
import { useAuth } from './context/AuthContext'
import { AuthScreen } from './components/AuthScreen'

function App() {
  const { theme, toggleTheme } = useTheme()
  const { isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return <AuthScreen />
  }

  return (
    <div className="app-container">
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid var(--border)' }}>
        <h1>Lorescape Map Admin</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={toggleTheme}>
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          <button className="btn btn-danger" onClick={logout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </header>
      <main style={{ padding: '20px' }}>
        <p>Welcome, Administrator!</p>
        <p>Current Theme: {theme}</p>
      </main>
    </div>
  )
}

export default App
