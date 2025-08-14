import { useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Register from './Components/Register'
import Aboutus from './Components/Aboutus'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Footer from './Components/Footer'
import Dashboard from './Components/Dashboard'
import Notices from './Components/Notices'


function App() {
const router = createBrowserRouter([
    {
      path:"/",
      element: <><Navbar/><Home/></>

    },
   
    {
      path:"/Register",
      element: <><Navbar/><Register/><Footer/></>

    },
    {
      path:"/Aboutus",
      element: <><Navbar/><Aboutus/><Footer/></>

    },
    {
      path:"/Dashboard",
      element: <><Navbar/><Dashboard/><Footer/></>

    },
    {
      path:"/Notices",
      element: <><Navbar/><Notices/><Footer/></>

    },

  ])

  return (
    <>
       <RouterProvider router={router}/>
    
    </>
  )
}

export default App
