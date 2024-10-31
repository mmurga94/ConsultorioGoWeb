import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { ServerCalls } from './services/server.js';

ServerCalls.initialize();

createRoot(document.getElementById('root')).render(
    <App />
)   