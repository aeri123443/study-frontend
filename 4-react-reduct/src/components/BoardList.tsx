import { useState } from 'react';
import styled from 'styled-components';
import { DragDropContext, type DropResult } from 'react-beautiful-dnd';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { deleteBoard, editBoardTitle, moveTask } from '../store/boardSlice';
import ListContainer from './ListContainer';
import ModalEdit from './ModalEdit';
import LoggerModal from './LoggerModal';
import ActionButton from './ActionButton';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const BoardCard = styled.section`
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const RightButtons = styled.div`
  display: flex;
  gap: 8px;
`;

export default function BoardList() {
  const dispatch = useAppDispatch();
  const { boards, logs } = useAppSelector((state) => state.board);
  const [editBoardId, setEditBoardId] = useState<string | null>(null);
  const [showLogs, setShowLogs] = useState(false);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    if (boards.length === 0) return;

    const board = boards[0];
    dispatch(
      moveTask({
        boardId: board.id,
        sourceListId: result.source.droppableId,
        destinationListId: result.destination.droppableId,
        sourceIndex: result.source.index,
        destinationIndex: result.destination.index,
      }),
    );
  };

  const editTarget = boards.find((board) => board.id === editBoardId) ?? null;

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Wrapper>
        <ActionButton type="button" onClick={() => setShowLogs(true)}>
          로그 보기
        </ActionButton>

        {boards.map((board) => (
          <BoardCard key={board.id}>
            <Header>
              <h2 style={{ margin: 0 }}>{board.title}</h2>
              <RightButtons>
                <ActionButton type="button" onClick={() => setEditBoardId(board.id)}>
                  수정
                </ActionButton>
                <ActionButton
                  type="button"
                  onClick={() => dispatch(deleteBoard({ boardId: board.id }))}
                >
                  삭제
                </ActionButton>
              </RightButtons>
            </Header>

            <ListContainer board={board} />
          </BoardCard>
        ))}

        {editTarget && (
          <ModalEdit
            initialValue={editTarget.title}
            onClose={() => setEditBoardId(null)}
            onSave={(title) => {
              dispatch(editBoardTitle({ boardId: editTarget.id, title }));
              setEditBoardId(null);
            }}
          />
        )}

        {showLogs && <LoggerModal logs={logs} onClose={() => setShowLogs(false)} />}
      </Wrapper>
    </DragDropContext>
  );
}