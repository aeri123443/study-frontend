import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';
import useCart from '@/hooks/useCart';
import { formatPrice } from '@/utils/format';

const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 16px;
`;

export default function BookItem({ book }) {
  const { addToCart } = useCart();

  return (
    <Card>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{formatPrice(book.price)}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Link to={`/books/${book.id}`}>상세보기</Link>
        <Button onClick={() => addToCart(book)}>장바구니 담기</Button>
      </div>
    </Card>
  );
}