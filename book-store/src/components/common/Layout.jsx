import styled from 'styled-components';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

const Main = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
`;

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </>
  );
}