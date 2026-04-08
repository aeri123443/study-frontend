const BOOKS_KEY = 'books';
const USERS_KEY = 'users';
const ORDERS_KEY = 'orders';

const seedBooks = [
  {
    id: 1,
    title: 'React 입문',
    author: '홍길동',
    description: 'React의 기본 개념과 컴포넌트 구조를 익히는 책',
    price: 18000,
  },
  {
    id: 2,
    title: '실전 TypeScript',
    author: '김개발',
    description: 'TypeScript를 실무에 적용하는 방법을 다루는 책',
    price: 22000,
  },
  {
    id: 3,
    title: '프론트엔드 아키텍처',
    author: '이구조',
    description: '유지보수 가능한 프론트엔드 구조 설계 가이드',
    price: 25000,
  },
];

export function initializeStorage() {
  if (!localStorage.getItem(BOOKS_KEY)) {
    localStorage.setItem(BOOKS_KEY, JSON.stringify(seedBooks));
  }

  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([]));
  }

  if (!localStorage.getItem(ORDERS_KEY)) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([]));
  }
}

export function getStorage(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

export function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export { BOOKS_KEY, USERS_KEY, ORDERS_KEY };