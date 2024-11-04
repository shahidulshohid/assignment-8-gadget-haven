import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './components/Routes/Routes.jsx'
import{ Toaster } from 'react-hot-toast';
import {
  RouterProvider
} from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Toaster />
  </StrictMode>,
)
