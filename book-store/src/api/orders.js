import { ORDERS_KEY, getStorage, setStorage, initializeStorage } from '@/api/storage';

initializeStorage();

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export async function createOrder({ user, items, orderInfo, totalPrice }) {
  await delay();

  const orders = getStorage(ORDERS_KEY);

  const newOrder = {
    id: Date.now(),
    userId: user.id,
    items,
    orderInfo,
    totalPrice,
    createdAt: new Date().toISOString(),
  };

  setStorage(ORDERS_KEY, [newOrder, ...orders]);

  return newOrder;
}

export async function fetchOrders(userId) {
  await delay();

  const orders = getStorage(ORDERS_KEY);
  return orders.filter((order) => order.userId === userId);
}