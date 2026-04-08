import styled from 'styled-components';
import { Draggable } from 'react-beautiful-dnd';
import type { TaskItem } from '../types/board';

const Card = styled.div`
  background: white;
  border-radius: 10px;
  padding: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 10px;
`;

interface TaskProps {
  task: TaskItem;
  index: number;
}

export default function Task({ task, index }: TaskProps) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <Card
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {task.content}
        </Card>
      )}
    </Draggable>
  );
}