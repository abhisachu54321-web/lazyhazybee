import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import './styles/index.css';
import App from './App';
// Set before mounting so reload/back navigation cannot restore scroll after the camera starts.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
