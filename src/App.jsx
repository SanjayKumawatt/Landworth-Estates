import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import TheProblem from './Pages/TheProblem'
import TheCompany from './Pages/Company'
import ProductStage from './Pages/ProductStage'
import WhoWeWorkWith from './Pages/WhoWorkWith'
import ReachUs from './Pages/ReachUs'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/the-problem",
          element:<TheProblem/>
        },
        {
          path:"/the-company",
          element:<TheCompany/>
        },
        {
          path:"/product-stage",
          element:<ProductStage/>
        },
        {
          path:"/who-we-work-with",
          element:<WhoWeWorkWith/>
        },
        {
          path:"/reach-us",
          element:<ReachUs/>
        },


      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App