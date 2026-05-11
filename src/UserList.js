// Importa o React e a classe Component,
// necessária para criar componentes baseados em classe
import React, { Component } from 'react';

// Importa o arquivo de estilos CSS do componente
import './UserList.css';

// Criação do componente UserList utilizando classe
class UserList extends Component {

  // O constructor é executado quando o componente é criado
  constructor(props) {

    // Chama o constructor da classe pai (Component)
    super(props);

    // Define o estado inicial do componente
    // users começa como um array vazio
    this.state = {
      users: []
    };

    // Variável usada para armazenar o setInterval
    // Isso permite limpar o intervalo depois
    this.userInterval = null;
  }

  // =========================================
  // componentDidMount()
  // =========================================
  // Executa automaticamente após o componente
  // ser exibido na tela (montado)
  //
  // Muito usado para:
  // - carregar dados de API
  // - iniciar timers
  // - abrir conexões
  componentDidMount() {

    // Exibe mensagem no console indicando
    // que o componente foi montado
    console.log('Componente montado!');

    // Atualiza o estado adicionando
    // usuários iniciais online
    this.setState({
      users: ['Alice', 'Bob', 'Charlie']
    });

    // Simula novos usuários entrando online
    // a cada 5 segundos
    this.userInterval = setInterval(() => {

      // Cria um usuário aleatório
      const newUser = `Usuário${Math.floor(Math.random() * 100)}`;

      // Atualiza a lista de usuários
      // usando o estado anterior
      this.setState((prevState) => ({
        users: [...prevState.users, newUser]
      }));

    }, 5000);
  }

  // =========================================
  // componentDidUpdate()
  // =========================================
  // Executa automaticamente sempre que
  // o estado ou as props do componente mudam
  //
  // Muito usado para:
  // - monitorar mudanças
  // - atualizar dados
  // - executar ações após atualizações
  componentDidUpdate(prevProps, prevState) {

    // Verifica se a lista de usuários mudou
    if (prevState.users !== this.state.users) {

      // Mostra no console os usuários atualizados
      console.log('Usuários atualizados:', this.state.users);
    }
  }

  // =========================================
  // componentWillUnmount()
  // =========================================
  // Executa automaticamente antes do componente
  // ser removido da tela
  //
  // Muito usado para:
  // - limpar timers
  // - cancelar requisições
  // - fechar conexões
  componentWillUnmount() {

    // Exibe mensagem de limpeza
    console.log('Desmontando componente, limpando dados...');

    // Remove o setInterval para evitar
    // consumo desnecessário de memória
    clearInterval(this.userInterval);
  }

  // =========================================
  // render()
  // =========================================
  // Responsável por retornar o HTML (JSX)
  // que será exibido na tela
  render() {

    return (

      <div className="user-container">

        {/* Título da lista */}
        <h2>Usuários Online</h2>

        <ul>

          {/* Percorre o array de usuários */}
          {this.state.users.map((user, index) => (

            // Exibe cada usuário na lista
            <li key={index}>{user}</li>

          ))}

        </ul>

      </div>
    );
  }
}

// Exporta o componente para ser usado em outros arquivos
export default UserList;