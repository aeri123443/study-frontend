import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '@/components/common/Title';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import useAuth from '@/hooks/useAuth';
import useCart from '@/hooks/useCart';
import { createOrder } from '@/api/orders';
import { formatPrice } from '@/utils/format';

export default function OrderPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, totalPrice, clearCart } = useCart();

  const [orderInfo, setOrderInfo] = useState({
    name: '',
    address: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('장바구니가 비어 있습니다.');
      return;
    }

    if (!orderInfo.name || !orderInfo.address || !orderInfo.phone) {
      alert('주문 정보를 모두 입력해주세요.');
      return;
    }

    await createOrder({
      user,
      items: cartItems,
      orderInfo,
      totalPrice,
    });

    clearCart();
    alert('주문이 완료되었습니다.');
    navigate('/orders');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Title>주문서 작성</Title>
      <p>총 결제 금액: {formatPrice(totalPrice)}</p>

      <Input
        name="name"
        placeholder="이름"
        value={orderInfo.name}
        onChange={handleChange}
      />
      <Input
        name="address"
        placeholder="주소"
        value={orderInfo.address}
        onChange={handleChange}
      />
      <Input
        name="phone"
        placeholder="연락처"
        value={orderInfo.phone}
        onChange={handleChange}
      />

      <Button type="submit">주문 완료</Button>
    </form>
  );
}