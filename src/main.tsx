import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App.tsx'
import StepByStep from './pages/by-step.tsx'
import AlgorithymPortugol from './pages/portugol.tsx'
import LandpageJob from './pages/landpage.tsx'

const router = createBrowserRouter([
  { path: "/" , element: <App/> },
  { path: "/by-step" , element: <StepByStep/> },
  { path: "/portugol" , element: <AlgorithymPortugol/> },
  { path: "/landpage" , element: <LandpageJob/> },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='w-screen border p-3 absolute'>
      <nav className='flex flex-row justify-between items-center'>
        <span><b>Aluno: </b>João Pedro Venâncio</span>
        <img className='h-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZxHBgN4gY_0NTozprxOE_k294ZlYSZny7Lg&s" alt="" />
        <span><b>Matrícula: </b>20222243014</span>
      </nav>
    </div>
    <RouterProvider router={router}/>
  </StrictMode>,
)
