import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RouterBasics  from './Phase-2-Advance-concepts/Module-02-Ecosystem-and-Architecture/01-react-router/01-router-basics/01-router-basics.jsx'
import RouterNavigate from './Phase-2-Advance-concepts/Module-02-Ecosystem-and-Architecture/01-react-router/02-router-navigate/02-router-navigate.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,

  // <StrictMode>
  //   <RouterBasics/>
  // </StrictMode>,

  <StrictMode>
    <RouterNavigate/>
  </StrictMode>
);
