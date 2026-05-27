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

  @media (max-width: 768px) {
    border-radius: 24px;
  }

  @media (max-width: 480px) {
    width: 100%;
    border-radius: 20px;
  }
`

export const Container = styled.div`
  background-color: #202940;

  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: space-between;

  min-height: 100vh;

  padding: 20px;
  gap: 20px;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 30px;
  background: #2b3653;

  @media (max-width: 768px) {
    gap: 24px;
    padding: 24px;
  }

  @media (max-width: 480px) {
    gap: 20px;
    padding: 20px;
  }
`

export const ContainerInputs = styled.div`
  display: flex;
  gap: 20px;
  width: 100%;

  > div:first-child {
    flex: 1;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 20px;

    > div {
      width: 100% !important;
    }
  }
`

export const Input = styled.input`
  border-radius: 20px;
  border: 1px solid #ccc;
  background-color: #fff;
  padding: 12px 20px;
  outline: none;
  width: 100%;
  font-size: 16px;

  @media (max-width: 480px) {
    padding: 14px 16px;
    font-size: 15px;
  }
`

export const InputLabel = styled.label`
color: #ccc;
font-size: 12px;
font-weight: 500;
margin-bottom: 10px;
`

export const SuccessMessage = styled.div`
  width: 100%;

  background: rgba(46, 204, 113, 0.15);

  color: #2ecc71;

  padding: 14px 20px;

  font-size: 14px;
  font-weight: 500;

  text-align: center;

  border-bottom: 1px solid rgba(46, 204, 113, 0.25);
`
