import { useState } from 'react';
import styled from 'styled-components';
import ActionButton from './ActionButton';

const Wrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
  background: white;
  padding: 12px;
  border-radius: 10px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
`;

const TextArea = styled.textarea`
  resize: none;
  min-height: 72px;
  padding: 10px 12px;
  border: 1px solid #d9dce7;
  border-radius: 8px;
`;

interface DropDownFormProps {
  placeholder: string;
  buttonText: string;
  onSubmit: (value: string) => void;
}

export default function DropDownForm({
  placeholder,
  buttonText,
  onSubmit,
}: DropDownFormProps) {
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
      <TextArea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
      />
      <ActionButton type="submit">{buttonText}</ActionButton>
    </Wrapper>
  );
}