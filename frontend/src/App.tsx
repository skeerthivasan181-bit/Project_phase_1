import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import CategoryBar from './components/CategoryBar'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CategoryBar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto p-4">
          <Outlet />
        </div>
      </main>
      <footer className="border-t bg-white">
        <Footer />
      </footer>
    </div>
  )
}

export default App
