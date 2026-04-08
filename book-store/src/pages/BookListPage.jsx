import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Title from '@/components/common/Title';
import Input from '@/components/common/Input';
import BookListGrid from '@/components/books/BookListGrid';
import { fetchBooks } from '@/api/books';

export default function BookListPage() {
  const [keyword, setKeyword] = useState('');

  const { data: books = [], isLoading, error } = useQuery({
    queryKey: ['books'],
    queryFn: fetchBooks,
  });

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(keyword.toLowerCase()),
  );

  if (isLoading) return <div>로딩중...</div>;
  if (error) return <div>에러가 발생했습니다.</div>;

  return (
    <div>
      <Title>도서 목록</Title>
      <Input
        placeholder="책 제목 검색"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <BookListGrid books={filteredBooks} />
    </div>
  );
}