import styled from 'styled-components';

export const Button = styled.button`

  background: ${({ theme }) =>
    theme === 'secondary'
      ? 'transparent'
      : 'linear-gradient(to right, #FD1D1D 0%, #FDB7B7 100%)'};

  color: ${({ theme }) =>
    theme === 'secondary'
      ? '#fff'
      : '#202940'};

  border: ${({ theme }) =>
    theme === 'secondary'
      ? '2px solid #fff'
      : 'none'};

  border-radius: 20px;

  padding: 16px 32px;

  width: 100%;
  font-size: 16px;
  font-weight: 700;

  cursor: pointer;

  transition: 0.3s;

  box-shadow: ${({ theme }) =>
    theme === 'secondary'
      ? 'none'
      : '0 5px 20px rgba(253, 29, 29, 0.3)'};

  &:hover {
    transform: translateY(-2px);
    opacity: 0.95;
  }

  &:active {
    transform: translateY(1px);
  }
`;