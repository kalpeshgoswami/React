import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Home from './components/Home'

const App = () => {

    const router = createBrowserRouter([{
        path:"/",
        element:<MainLayout/>,
        children:[{
            index:true,
            element:<Home/>
        }]
    }])


  return (
    <div>App</div>
  )
}

export default App