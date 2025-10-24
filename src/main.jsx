import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//configurando o router
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Igreja from './pages/Igreja.jsx'

import App from './App.jsx'
import Home from './pages/Home.jsx'
import Cultos from './pages/Cultos.jsx'
import Contatos from './pages/Contatos.jsx'
import SaibaMais from './pages/SaibaMais.jsx'
import { Analytics } from "@vercel/analytics/react";

//lista com páginas em formato de objeto
const router = createBrowserRouter([
  {
    path:'/',
    element: <App/>,
    children: [
      {
        path: '/',
        element: <Home/>,
      },
      {
        path: 'igreja',
        element: <Igreja/>
      },
      {
        path: 'cultos',
        element: <Cultos/>,
      },
      {
        path: 'contatos',
        element: <Contatos/>
      },
      {
        path: 'saibaMais',
        element: <SaibaMais/>
      }
    ]
  },
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
    <Analytics />
  </StrictMode>,
)
