import { useState } from 'react';
import styled from 'styled-components';
import { signInWithPopup, signOut } from 'firebase/auth';
import BoardList from './components/BoardList';
import SideForm from './components/SideForm';
import ActionButton from './components/ActionButton';
import { GlobalStyle } from './styles/GlobalStyle';
import { useAppDispatch, useAppSelector } from './hooks/reduxHooks';
import { addBoard } from './store/boardSlice';
import { clearUser, setUser } from './store/userSlice';
import { auth, provider } from './firebase/config';

const Layout = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 20px 80px;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const UserBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export default function App() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    try {
      const result = await signInWithPopup(auth, provider);
      dispatch(
        setUser({
          uid: result.user.uid,
          displayName: result.user.displayName ?? '이름 없음',
          email: result.user.email ?? '',
          photoURL: result.user.photoURL ?? '',
        }),
      );
    } catch (err) {
      console.error(err);
      setError('로그인에 실패했습니다. Firebase 설정을 확인해주세요.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
    } catch (err) {
      console.error(err);
      setError('로그아웃에 실패했습니다.');
    }
  };

  return (
    <>
      <GlobalStyle />
      <Layout>
        <TopBar>
          <div>
            <h1 style={{ margin: 0 }}>Kanban Board</h1>
            <p style={{ margin: '8px 0 0', color: '#666' }}>
              Redux + DnD + Firebase 연습용 프로젝트
            </p>
          </div>

          {user ? (
            <UserBox>
              <span>{user.displayName}</span>
              <ActionButton type="button" onClick={handleLogout}>
                로그아웃
              </ActionButton>
            </UserBox>
          ) : (
            <ActionButton type="button" onClick={handleLogin}>
              Google 로그인
            </ActionButton>
          )}
        </TopBar>

        {error && <p style={{ color: 'crimson' }}>{error}</p>}

        <SideForm
          placeholder="새 게시판 제목을 입력하세요"
          onSubmit={(title) => dispatch(addBoard({ title }))}
        />

        <BoardList />
      </Layout>
    </>
  );
}