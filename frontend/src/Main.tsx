import React, {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import App from './App.tsx'
/**
 * main.tsx
 *
 * Entry point of the React application.
 * - Creates and mounts the root React component
 * - Wraps the app in React.StrictMode for highlighting potential issues
 */

// Mount the App component to the #root DOM node
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App/>
    </StrictMode>,
)

