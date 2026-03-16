import CreateUser from './components/CreateUser.jsx'
import GetUsers from './components/GetUsers.jsx'

import './App.css'

function App() {
  return (
    <>
      <h1>Porra</h1>

      <CreateUser />
      
    <div>
      <h2>Lista de Usuários</h2>

      <table border='1'>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          <GetUsers />
        </tbody>
      </table>

    </div>
    </>
  )
}

export default App
