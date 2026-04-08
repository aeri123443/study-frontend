import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import Title from '@/components/common/Title';
import Button from '@/components/common/Button';
import useCart from '@/hooks/useCart';
import { fetchBookById } from '@/api/books';
import { formatPrice } from '@/utils/format';

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', id],
    queryFn: () => fetchBookById(id),
  });

  if (isLoading) return <div>로딩중...</div>;
  if (error || !book) return <div>도서를 찾을 수 없습니다.</div>;

  return (
    <div>
      <Title>{book.title}</Title>
      <p>저자: {book.author}</p>
      <p>가격: {formatPrice(book.price)}</p>
      <p>{book.description}</p>

      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={() => addToCart(book)}>장바구니 담기</Button>
        <Button onClick={() => navigate('/cart')}>장바구니 보기</Button>
      </div>
    </div>
  );
}