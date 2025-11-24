import './App.css'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'

function App(){
  const [route, setRoute] = useState(() => window.location.hash.replace('#','') || '/')

  useEffect(()=>{
    const onHash = () => setRoute(window.location.hash.replace('#','') || '/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  },[])

  let Page
  switch(route){
    case '/projects': Page = Projects; break
    case '/about': Page = About; break
    case '/contact': Page = Contact; break
    case '/':
    default: Page = Home; break
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Page />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">© {new Date().getFullYear()} Ghani — Built with React & Vite</div>
      </footer>
    </div>
  )
}

export default App
