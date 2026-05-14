import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter , createRoutesFromElements  , RouterProvider , Router , Route } from 'react-router-dom'
import Login from './Auth/Login'
import Register from './Auth/register'
import LayOut from './LayOut'
import Home from './pages/Home'
import Employee from './pages/Employee'
import Salary from './pages/Salary'
import Reports from './pages/Reports'
import Profile from './pages/Profile'
import { ToastProvider } from './components'

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path='/' element={<Login />} />
    <Route path='/register' element={<Register />} />
    <Route path='/dashboard' element={<LayOut />} >
    <Route path='overview' element={<Home />} />
    <Route path='employees' element={<Employee />} />
    <Route path='salary' element={<Salary />} />
    <Route path='reports'  element={<Reports />} />
    <Route path='profile'  element={<Profile />} />
    </Route>
    </>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider >
    <RouterProvider  router={router} />
    </ToastProvider>
  </StrictMode>,
)
