// Importa o React e o hook useState
//
// useState é utilizado para criar estados
// em componentes funcionais
import React, { useState } from 'react';

// Importa o arquivo de estilos do App
import './App.css';

// Importa o componente UserList
import UserList from './UserList';

// =========================================
// Componente principal da aplicação
// =========================================
function App() {

  // =========================================
  // useState()
  // =========================================
  // Cria um estado chamado showUsers
  //
  // showUsers:
  // armazena se o componente UserList
  // deve aparecer na tela
  //
  // setShowUsers:
  // função responsável por alterar o estado
  //
  // true:
  // valor inicial do estado
  const [showUsers, setShowUsers] = useState(true);

  // =========================================
  // renderização do componente
  // =========================================
  return (

    <div className="App">

      {/* Título principal da aplicação */}
      <h1>Painel UserTracker</h1>

      {/* =========================================
          Botão para montar/desmontar componente
         ========================================= */}
      <button

        // Quando o botão é clicado,
        // o valor de showUsers é invertido
        //
        // true -> false
        // false -> true
        onClick={() => setShowUsers(!showUsers)}
      >

        {/* Operador ternário
            Se showUsers for true:
            mostra "Desmontar Componente"

            Se for false:
            mostra "Montar Componente"
        */}
        {showUsers
          ? 'Desmontar Componente'
          : 'Montar Componente'}

      </button>

      {/* =========================================
          Renderização condicional
         =========================================

         Se showUsers for true:
         o componente UserList aparece.

         Se for false:
         o componente é removido da tela.
      */}
      {showUsers && <UserList />}

    </div>
  );
}

// Exporta o componente App
// para ser usado no index.js
export default App;