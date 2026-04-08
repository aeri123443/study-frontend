import { BOOKS_KEY, getStorage, initializeStorage } from '@/api/storage';

initializeStorage();

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchBooks() {
  await delay();
  return getStorage(BOOKS_KEY);
}

export async function fetchBookById(id) {
  await delay();
  const books = getStorage(BOOKS_KEY);
  return books.find((book) => String(book.id) === String(id));
}