import styled from "styled-components";

export const Container = styled.footer`
  width: 100%;

  padding: 20px;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 12px;

  color: #d8d7d3;
  font-size: 14px;

  flex-wrap: wrap;
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255,255,255,0.08);
  
  p {
    margin: 0;
    white-space: nowrap;
  }

  @media (max-width: 480px) {
    gap: 8px;
    font-size: 13px;
  }
`;

export const IconLink = styled.a`
  color: #d8d7d3;
  font-size: 20px;
  display: flex;
  margin: 0 5px;

  transition: 0.3s;

  &:hover {
    color: #7e231d;
    transform: scale(1.1);
  }
`
export const Icons = styled.div`
  display: flex;
  align-items: center;
`

export const NameLink = styled.a`
  color: #d8d7d3;

  font-weight: 500;

  text-decoration: none;

  white-space: nowrap;

  transition: 0.3s;

  &:hover {
    color: #7e231d;
  }
`