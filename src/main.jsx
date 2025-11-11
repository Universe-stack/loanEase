import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@fontsource/instrument-sans/400.css"; // Regular
import "@fontsource/instrument-sans/500.css"; // Medium
import "@fontsource/instrument-sans/700.css"; // Bold
import { AuthProvider } from './context/AuthContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
