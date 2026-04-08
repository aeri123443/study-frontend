import { useState } from 'react';
import styled from 'styled-components';
import ActionButton from './ActionButton';

const Wrapper = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  flex: 1;
  border: 1px solid #d9dce7;
  border-radius: 8px;
  padding: 10px 12px;
`;

interface SideFormProps {
  placeholder: string;
  onSubmit: (value: string) => void;
}

export default function SideForm({ placeholder, onSubmit }: SideFormProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setValue('');
  };

  return (
    <Wrapper onSubmit={handleSubmit}>
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
      />
      <ActionButton type="submit">추가</ActionButton>
    </Wrapper>
  );
}