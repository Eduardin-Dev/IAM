import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import StickyPortrait from './components/StickyPortrait'
import Home from './pages/Home'
import RenascerGleba2 from './pages/RenascerGleba2'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <ScrollProgress />
      <CustomCursor />
      <StickyPortrait />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/renascer-gleba-2" element={<RenascerGleba2 />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
