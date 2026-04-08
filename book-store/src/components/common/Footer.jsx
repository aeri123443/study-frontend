import styled from 'styled-components';

const Wrapper = styled.footer`
  padding: 20px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin-top: 40px;
  text-align: center;
`;

export default function Footer() {
  return <Wrapper>© 2026 Book Store</Wrapper>;
}