import React from 'react'
import ReactDOM from 'react-dom/client'
import './global.css'
import App from './App.jsx'

// Captura o evento de instalação PWA o mais cedo possível,
// antes do React montar — senão o evento já passou quando o componente registra o listener.
window.__pwaInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__pwaInstallPrompt = e;
  window.dispatchEvent(new Event('pwainstallready'));
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
