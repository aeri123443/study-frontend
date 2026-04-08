import styled from 'styled-components';
import type { BoardItem } from '../types/board';
import List from './List';

const Wrapper = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 12px;
`;

interface ListContainerProps {
  board: BoardItem;
}

export default function ListContainer({ board }: ListContainerProps) {
  return (
    <Wrapper>
      {board.lists.map((list) => (
        <List key={list.id} boardId={board.id} list={list} />
      ))}
    </Wrapper>
  );
}