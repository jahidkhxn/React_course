import { useState, useEffect } from "react";
import "./ScrollTop.css"

function ScrollTop() {

    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 200)
        }
        
        handleScroll()
        
        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
        return(
            <button
                type="button"
                className={`scroll-top ${visible ? "show" : ""}`}
                onClick={scrollToTop}
                aria-label="Scroll to top"
            >
                <svg
                    width='20' height='20'
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth='2'
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1='12' y1='19' x2='12' y2='5'/>
                    <polyline points="6 11 12 5 18 11"/>
                </svg>

            </button>
        )
}

export default ScrollTop