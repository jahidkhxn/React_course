import './App.css'
import Home from './Components/Home'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'





function App() {

    useEffect(() => {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out'
      })
    }, [])
  return (
    <>
    
    <Home />
    
    </>
  )
}

export default App
