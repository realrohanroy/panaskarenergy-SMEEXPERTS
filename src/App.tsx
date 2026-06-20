import { Hero } from './components/Hero'
import { Sections } from './components/Sections'
import { ThemeToggle } from './components/ThemeToggle'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-500">
      <Hero />
      <Sections />
      <ThemeToggle />
    </div>
  )
}

export default App
