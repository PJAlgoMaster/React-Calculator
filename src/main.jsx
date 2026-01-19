import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Imports the main App component
import './index.css'; // Imports the global styles

// Finds the root HTML element (usually <div id="root">) and renders the app inside it.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> 
  </React.StrictMode>,
);