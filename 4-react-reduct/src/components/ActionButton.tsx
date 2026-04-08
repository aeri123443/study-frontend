import styled from 'styled-components';
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

const Button = styled.button`
  border: none;
  border-radius: 8px;
  padding: 10px 14px;
  background: #4f46e5;
  color: white;
  font-weight: 600;

  &:hover {
    opacity: 0.92;
  }
`;

export default function ActionButton(
  props: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>,
) {
  return <Button {...props}>{props.children}</Button>;
}