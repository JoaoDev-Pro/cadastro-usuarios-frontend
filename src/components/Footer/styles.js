import styled from "styled-components";

export const Container = styled.footer`
  width: 100%;
  padding: 20px;
  margin-top: 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  gap: 12px;

  color: #d8d7d3;
  font-size: 14px;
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

  transition: 0.3s;

  &:hover {
    color: #7e231d;
  }
`