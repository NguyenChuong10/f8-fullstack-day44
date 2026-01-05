import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import * as zod from "zod"
import { Provider as ReduxProvider } from 'react-redux'
import store from './store/store.js'
import * as Sentry from "@sentry/react";
import ErrorBoundary from './components/errorBoudary.jsx'
zod.config(zod.locales.vi());



Sentry.init({
  dsn: "https://5cb29df762b908ba4b7ad3569d1a22e3@o4510658761129984.ingest.us.sentry.io/4510658762244096",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true
});

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <ReduxProvider store={store}>
      <App />
    </ReduxProvider>,
  </ErrorBoundary>
)
