import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-700.css'
import App from './App.jsx'
import './index.css'

const rootElement = document.getElementById('root')
const appTree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

if (rootElement) {
  if (rootElement.hasAttribute('data-prerendered') || rootElement.children.length > 0) {
    ReactDOM.hydrateRoot(rootElement, appTree)
  } else {
    ReactDOM.createRoot(rootElement).render(appTree)
  }
  rootElement.setAttribute('data-hydrated', 'true')
}
