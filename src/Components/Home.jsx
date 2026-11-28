import { useState, useEffect } from "react"
import Header from "./Header/Header"
import Preloader from "./Preloader/Preloader"
import Section from "./Section"



function Home() {

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading ? (
          <Preloader />
      ) : (
        <>
          <Header />
          <Section />
        </>
      )
      }
    </>
  )
}

export default Home