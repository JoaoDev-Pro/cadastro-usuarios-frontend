import styled from 'styled-components'

export const Card = styled.div`
  width: 90vw;
  max-width: 500px;

  border-radius: 30px;

  overflow: hidden;

  background: #2b3653;

  box-shadow:
    0 10px 40px rgba(0,0,0,0.35);

  backdrop-filter: blur(10px);
`

export const Container = styled.div`
background-color: #202940;
display: flex;
flex-direction: column;
justify-content: space-evenly;
align-items: center;
min-height: 100vh;
padding: 20px;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 30px;
  background: #2b3653;
`

export const ContainerInputs = styled.div`
display: flex;
gap: 20px;
width: 100%;
 > div:first-child {
    flex: 1;
  }
`

export const Input = styled.input`
border-radius: 20px;
border: 1px solid #ccc;
background-color: #fff ;
padding: 12px 20px;
outline: none;
width: 100%;
font-size: 16px;
`

export const InputLabel = styled.label`
color: #ccc;
font-size: 12px;
font-weight: 500;
margin-bottom: 10px;
`


