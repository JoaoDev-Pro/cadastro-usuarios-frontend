import styled from "styled-components"

export const Background = styled.div`
  background:
    linear-gradient(
      to right,
      #FD1D1D 0%,
      #FDB7B7 100%
    );

  width: 100%;

  min-height: 200px;

  display: flex;
  flex-direction: column;

  justify-content: center;
  align-items: center;

  gap: 6px;

  padding: 20px 20px;

  img {
    width: 240px;
    object-fit: contain;
  }
`
export const Title = styled.h2`
color: #fff;
text-align: center;
font-size: 26px;
font-weight: 500;
font-style: normal;
`
