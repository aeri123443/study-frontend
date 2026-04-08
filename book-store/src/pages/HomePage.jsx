import { Link } from 'react-router-dom';
import Title from '@/components/common/Title';

export default function HomePage() {
  return (
    <div>
      <Title>온라인 서점 예제</Title>
      <p>React, Context API, styled-components, react-query 예제 프로젝트</p>
      <Link to="/books">도서 보러가기</Link>
    </div>
  );
}