import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { AnimatedBackground } from './components/ui/AnimatedBackground'
import { CursorGlow } from './components/ui/CursorGlow'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { LanguageProvider } from './i18n/LanguageContext'
import { Home } from './pages/Home'
import { Footer } from './sections/Footer'
import { Navbar } from './sections/Navbar'

const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <div className="relative min-h-screen bg-paper text-ink">
            <AnimatedBackground />
            <ScrollProgress />
            <CursorGlow />
            <Navbar />
            <main>
              <Suspense fallback={null}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
