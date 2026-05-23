
import styled from 'styled-components'

export const Container = styled.div`
background-color: #202940;
display: flex;
flex-direction: column;
justify-content: space-evenly;
align-items: center;
min-height: 100vh;
padding: 20px;
`

export const Card = styled.div`
  width: 90vw;
  max-width: 450px;
  border-radius: 40px;
  background: #2b3653;
  box-shadow: 0 10px 40px rgba(0,0,0,0.35);
  backdrop-filter: blur(10px);
  padding-bottom: 35px;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: 90vh;
  overflow: hidden;
`

export const UsersContainer = styled.div`
  width: 100%;
  padding: 20px;
  max-height: 500px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    margin: 10px 0 20px;
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,0.2);
    border-radius: 999px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255,255,255,0.35);
  }
`

export const UserCard = styled.div`
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 15px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.1);
  }
`

export const Avatar = styled.img`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ffffff30;
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;

  p {
    color: #e8ecf3;
    margin: 0;
    font-size: 14px;
    line-height: 20px;
    text-transform: capitalize;
  }

  strong {
    color: #5ad7ff;
    font-weight: 600;
  }
`

export const ButtonsContainer = styled.div`
  width: 100%;
  padding: 0 35px;
  margin-top: 10px;
`

export const TrashButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;


  img {
    width: 18px;
    height: 18px;
  }

  &:hover {
    opacity: 0.7;
  }
`
