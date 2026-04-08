import { useQuery } from '@tanstack/react-query';
import Title from '@/components/common/Title';
import useAuth from '@/hooks/useAuth';
import { fetchOrders } from '@/api/orders';
import { formatDate, formatPrice } from '@/utils/format';

export default function OrderListPage() {
  const { user } = useAuth();

  const { data: orders = [], isLoading, error } = useQuery({
    queryKey: ['orders', user?.id],
    queryFn: () => fetchOrders(user.id),
    enabled: !!user?.id,
  });

  if (isLoading) return <div>로딩중...</div>;
  if (error) return <div>주문 내역을 불러오지 못했습니다.</div>;

  return (
    <div>
      <Title>주문 내역</Title>

      {orders.length === 0 ? (
        <p>주문 내역이 없습니다.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
            }}
          >
            <p>주문일: {formatDate(order.createdAt)}</p>
            <p>총 금액: {formatPrice(order.totalPrice)}</p>
            <p>주문자: {order.orderInfo.name}</p>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.title} / {item.quantity}권
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}