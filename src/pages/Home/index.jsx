

import { Card, Container, InputLabel, Input, ContainerInputs, Form } from './styles.js'

import { useRef } from 'react'

import { useNavigate } from 'react-router-dom'

import api from '../../services/api.js'

import Button from '../../components/Button'

import TopBackground from '../../components/TopBackground'

import Footer from '../../components/Footer';

function Home() {
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  const navigate = useNavigate(); 

  async function registerNewUser() {
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
      email: inputEmail.current.value
    })
  }

  return (
    <Container>

      <Card>
        <TopBackground>Cadastrar Usuário</TopBackground>

        <Form>

          <ContainerInputs>
            <div>
              <InputLabel>Nome:</InputLabel>
              <Input type="text" placeholder="Nome do usuário" ref={inputName} />
            </div>

            <div style={{ width: '120px' }}>
              <InputLabel>Idade:</InputLabel>
              <Input type="number" placeholder="00" ref={inputAge} />
            </div>

          </ContainerInputs>

          <div style={{ width: '100%' }}>
            <InputLabel>Email:</InputLabel>
            <Input type="email" placeholder="exemplo@email.com" ref={inputEmail} />
          </div>

          <Button type="button" onClick={registerNewUser} style={{ width: '100%' }} theme="primary">
            Cadastrar Usuário
          </Button>

          <Button type="button" theme="secondary" onClick={() => navigate('/lista-de-usuarios')} style={{ width: '100%' }}>
            Ver lista de usuários
          </Button>

        </Form>
      </Card>

      <Footer />

    </Container>


  )
}

export default Home

