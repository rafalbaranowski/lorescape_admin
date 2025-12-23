import { useTheme } from './context/ThemeContext'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app-container">
      <h1>Lorescape Map Admin</h1>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}

export default App