import styled from 'styled-components';

const StyledTitle = styled.h1`
  font-size: 28px;
  margin: 0 0 20px;
`;

export default function Title({ children }) {
  return <StyledTitle>{children}</StyledTitle>;
}