import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import '../src/style/index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
        <App />
        <Toaster />
  </StrictMode>
)
