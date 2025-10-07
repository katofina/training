
import './App.css'
import { ChildComp } from './components/ChildComp'
import { ThemeProvider } from './context/ThemeProvider'

function App() {
  return (
    <ThemeProvider>
      <ChildComp/>
    </ThemeProvider>
  )
}

export default App
