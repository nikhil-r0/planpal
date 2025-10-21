import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from 'react-router'
import Dashboard from './pages/Dashboard.tsx'
import Home from './pages/Home.tsx'
import Layout from './components/Layout.tsx'
import { RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <Home/> }, // Renders HomePage inside the Layout's Outlet
          { path: 'dashboard', element: <Dashboard/> }, // Renders AboutPage inside the Layout's Outlet
        ],
      },
      // Other routes that might not use this layout
]);


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
