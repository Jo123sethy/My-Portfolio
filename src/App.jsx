import React from 'react'
import "./index.css"
import { RouterProvider } from 'react-router-dom'
import GlobalContex from  './components/globalcontext/Globalcontext'
import { router } from './components/routing/Routing'

const App = () => {
    return (
     <GlobalContex>
        <RouterProvider router={router} />
     </GlobalContex>
    )
}

export default App