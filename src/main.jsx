import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/main.scss';
import ThemeProvider from "./context/ThemeProvider.jsx";
// import AnimatedCursor from './components/common-comps/AnimatedCursor/AnimatedCursor.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
      {/* <AnimatedCursor /> */}
    </ThemeProvider>
  </StrictMode>,
)
