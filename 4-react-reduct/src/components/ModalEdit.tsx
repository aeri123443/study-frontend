import { useState } from 'react';
import styled from 'styled-components';
import ActionButton from './ActionButton';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Box = styled.div`
  width: 360px;
  background: white;
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Input = styled.input`
  border: 1px solid #d9dce7;
  border-radius: 8px;
  padding: 10px 12px;
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`;

interface ModalEditProps {
  initialValue: string;
  onClose: () => void;
  onSave: (value: string) => void;
}

export default function ModalEdit({ initialValue, onClose, onSave }: ModalEditProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <Overlay>
      <Box>
        <h3 style={{ margin: 0 }}>제목 수정</h3>
        <Input value={value} onChange={(event) => setValue(event.target.value)} />
        <ButtonRow>
          <ActionButton type="button" onClick={onClose}>
            취소
          </ActionButton>
          <ActionButton
            type="button"
            onClick={() => {
              const trimmed = value.trim();
              if (!trimmed) return;
              onSave(trimmed);
            }}
          >
            저장
          </ActionButton>
        </ButtonRow>
      </Box>
    </Overlay>
  );
}