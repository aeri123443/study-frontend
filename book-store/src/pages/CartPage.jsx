import { useNavigate } from 'react-router-dom';
import Title from '@/components/common/Title';
import Button from '@/components/common/Button';
import CartItem from '@/components/cart/CartItem';
import useCart from '@/hooks/useCart';
import { formatPrice } from '@/utils/format';

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, totalPrice } = useCart();

  return (
    <div>
      <Title>장바구니</Title>

      {cartItems.length === 0 ? (
        <p>장바구니가 비어 있습니다.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <h3>총 금액: {formatPrice(totalPrice)}</h3>
          <Button onClick={() => navigate('/order')}>주문하기</Button>
        </>
      )}
    </div>
  );
}