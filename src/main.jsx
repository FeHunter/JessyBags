import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import './index.css'
import { APP_SETTINGS } from './shared/config/AppSettings.js'

const themeVariables = {
  '--background-color': APP_SETTINGS.theme.backgroundColor,
  '--header-color': APP_SETTINGS.theme.headerColor,
  '--surface-color': APP_SETTINGS.theme.surfaceColor,
  '--button-border': APP_SETTINGS.theme.primarySoftColor,
  '--button-color': APP_SETTINGS.theme.primaryColor,
  '--button-text-color': APP_SETTINGS.theme.buttonTextColor,
  '--text-color': APP_SETTINGS.theme.textColor,
  '--i-color': APP_SETTINGS.theme.primaryColor,
  '--box-shadow-color': APP_SETTINGS.theme.shadowColor,
  '--border-color': APP_SETTINGS.theme.borderColor,
  '--font-family': APP_SETTINGS.theme.fontFamily,
  '--font-family-body': APP_SETTINGS.theme.bodyFontFamily,
}
Object.entries(themeVariables).forEach(([name, value]) => {
  document.documentElement.style.setProperty(name, value)
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
