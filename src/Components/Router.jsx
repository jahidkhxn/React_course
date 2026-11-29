import { createBrowserRouter, RouterProvider } from "react-router-dom"

import Button from "./Button/Button"
import Header from "./Header/Header"
import Section from "./Section/Section"
import Home from "./Home"




const routers = createBrowserRouter([
    {
        path: '/',
        
    },
    {
        path: '/about',
        element: <Button  text='Get Started'/> ,
    },
    {
        path: '/head',
        element: <Header />
    },
])

function Router() {
    return(

        <RouterProvider router={routers}></RouterProvider>
    )
}

export default Router