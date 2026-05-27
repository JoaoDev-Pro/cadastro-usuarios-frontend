import { useEffect, useState } from 'react'

import api from '../../services/api.js'

import Button from '../../components/Button'

import TopBackground from '../../components/TopBackground'

import Trash from '../../assets/trash.png'

import {
  Container,
  Card,
  UsersContainer,
  UserCard,
  Avatar,
  UserInfo,
  ButtonsContainer,
  TrashButton,
  SuccessMessage
} from './styles.js'

import Footer from '../../components/Footer'


function ListUsers() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    async function getUsers() {
      const usersFromApi = await api.get('/usuarios')
      setUsers(usersFromApi.data)
    }

    getUsers()
  }, [])

  const [successMessage, setSuccessMessage] = useState('')

  async function deleteUser(id) {
    await api.delete(`/usuarios/${id}`)

    setUsers(prevUsers =>
      prevUsers.filter(user => user.id !== id)
    )

    setSuccessMessage('Usuário excluído com sucesso!')

    setTimeout(() => {
      setSuccessMessage('')
    }, 3000)
  }

  return (
    <Container>

      <Card>

        <TopBackground>
          Lista de Usuários
        </TopBackground>

        {successMessage && (
          <SuccessMessage>
            {successMessage}
          </SuccessMessage>
        )}

        <UsersContainer>

          {users.map((user) => (

            <UserCard key={user.id}>

              <Avatar
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                alt={user.name}
              />

              <UserInfo>
                <p>
                  <strong>Nome:</strong> {user.name}
                </p>

                <p>
                  <strong>Email:</strong> {user.email}
                </p>

                <p>
                  <strong>Idade:</strong> {user.age} anos
                </p>
              </UserInfo>

              <TrashButton onClick={() => deleteUser(user.id)}>
                <img src={Trash} alt="Deletar usuário" />
              </TrashButton>

            </UserCard>

          ))}

        </UsersContainer>

        <ButtonsContainer>

          <Button type="button" theme="primary" onClick={() => window.history.back()} style={{ width: '100%' }}>
            Voltar
          </Button>

        </ButtonsContainer>

      </Card>

      <Footer />

    </Container>
  )
}

export default ListUsers