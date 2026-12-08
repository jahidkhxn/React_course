import { useState, useEffect } from "react"
import Header from "./Header/Header"
import Preloader from "./Preloader/Preloader"
import Section from "./Section/Section"
import About from "./About/About"
import ScrollTop from "./ScrollTop/ScrollTop"
import Counter from "./Counter/Counter"
import MeraApp from "./API/MeraApp"
import Myapp from "./Loginpage/Myapp"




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
          {/* <Header />
          <Section />
          <About />
          <Counter /> */}
          {/* <MeraApp /> */}
          {/* <ScrollTop /> */}
          <Myapp />
        </>
      )
      }
    </>
  )
}

export default Home