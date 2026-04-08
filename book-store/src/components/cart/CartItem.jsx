import styled from 'styled-components';
import Button from '@/components/common/Button';
import useCart from '@/hooks/useCart';
import { formatPrice } from '@/utils/format';

const Wrapper = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
`;

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <Wrapper>
      <h3>{item.title}</h3>
      <p>{formatPrice(item.price)}</p>
      <p>수량: {item.quantity}</p>

      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={() => updateQuantity(item.id, 1)}>+</Button>
        <Button onClick={() => updateQuantity(item.id, -1)}>-</Button>
        <Button variant="danger" onClick={() => removeItem(item.id)}>
          삭제
        </Button>
      </div>
    </Wrapper>
  );
}