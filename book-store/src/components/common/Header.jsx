import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import useThemeMode from '@/hooks/useThemeMode';
import Button from '@/components/common/Button';

const Wrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Nav = styled.nav`
  display: flex;
  gap: 16px;
  align-items: center;
`;

export default function Header() {
  const { user, isLoggedIn, logout } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Wrapper>
      <Link to="/">📚 Book Store</Link>

      <Nav>
        <Link to="/books">도서목록</Link>
        <Link to="/cart">장바구니</Link>
        <Link to="/orders">주문내역</Link>

        <Button onClick={toggleTheme}>
          {isDark ? '라이트모드' : '다크모드'}
        </Button>

        {isLoggedIn ? (
          <>
            <span>{user.nickname}님</span>
            <Button onClick={handleLogout}>로그아웃</Button>
          </>
        ) : (
          <>
            <Link to="/login">로그인</Link>
            <Link to="/signup">회원가입</Link>
          </>
        )}
      </Nav>
    </Wrapper>
  );
}