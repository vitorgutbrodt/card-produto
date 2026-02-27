console.log("MAIN.JSX CARREGOU");

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('app')).render( // é essa parte aqui que manda o react criar a tela
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

document.getElementById('app').innerHTML = '<h1>JS CARREGOU</h1>';
