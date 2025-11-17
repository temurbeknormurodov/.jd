import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'react-toastify/dist/ReactToastify.css'
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ToastContainer } from 'react-toastify';
import { Toaster } from 'sonner';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <App />
      <Toaster position='top-right'/>
    </StrictMode>
  </BrowserRouter>
);
