import { useState } from 'react';
import styled from 'styled-components';
import { Droppable } from 'react-beautiful-dnd';
import type { ListItem } from '../types/board';
import Task from './Task';
import DropDownForm from './DropDownForm';
import { useAppDispatch } from '../hooks/reduxHooks';
import { addTask } from '../store/boardSlice';

const Wrapper = styled.div`
  width: 300px;
  min-width: 300px;
  background: #eef1f7;
  border-radius: 14px;
  padding: 14px;
`;

const Title = styled.h3`
  margin: 0 0 12px;
  font-size: 18px;
`;

const ToggleButton = styled.button`
  margin-top: 8px;
  border: none;
  background: transparent;
  color: #4f46e5;
  font-weight: 600;
`;

interface ListProps {
  boardId: string;
  list: ListItem;
}

export default function List({ boardId, list }: ListProps) {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Wrapper>
      <Title>{list.title}</Title>

      <Droppable droppableId={list.id}>
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {list.tasks.map((task, index) => (
              <Task key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {isOpen ? (
        <DropDownForm
          placeholder="새 태스크 내용을 입력하세요"
          buttonText="태스크 추가"
          onSubmit={(content) => {
            dispatch(addTask({ boardId, listId: list.id, content }));
            setIsOpen(false);
          }}
        />
      ) : (
        <ToggleButton onClick={() => setIsOpen(true)}>+ 태스크 추가</ToggleButton>
      )}
    </Wrapper>
  );
}