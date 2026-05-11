// Importa a biblioteca React,
// necessária para criar componentes React
import React from 'react';

// Importa o ReactDOM responsável por renderizar
// a aplicação React no navegador
import ReactDOM from 'react-dom/client';

// Importa o arquivo CSS global da aplicação
import './index.css';

// Importa o componente principal App
import App from './App';

// =========================================
// ReactDOM.createRoot()
// =========================================
// Cria a raiz da aplicação React.
//
// document.getElementById('root')
// procura no arquivo index.html a div:
//
// <div id="root"></div>
//
// Todo o projeto React será exibido dentro dela.
const root = ReactDOM.createRoot(
  document.getElementById('root')
);

// =========================================
// root.render()
// =========================================
// Responsável por renderizar os componentes
// React na tela do navegador
root.render(

  // =========================================
  // React.StrictMode
  // =========================================
  // Modo de desenvolvimento do React.
  //
  // Serve para identificar:
  // - práticas antigas
  // - erros potenciais
  // - problemas no código
  //
  // Ele NÃO aparece na interface do usuário.
  <React.StrictMode>

    {/* Componente principal da aplicação */}
    <App />

  </React.StrictMode>
);