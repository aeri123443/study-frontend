import styled from 'styled-components';
import BookItem from '@/components/books/BookItem';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;

export default function BookListGrid({ books }) {
  return (
    <Grid>
      {books.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </Grid>
  );
}