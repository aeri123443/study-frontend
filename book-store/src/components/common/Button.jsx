import styled from 'styled-components';

const StyledButton = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${({ theme, $variant }) =>
    $variant === 'danger' ? theme.colors.danger : theme.colors.primary};
  color: white;
  cursor: pointer;
`;

export default function Button({ children, variant, ...props }) {
  return (
    <StyledButton $variant={variant} {...props}>
      {children}
    </StyledButton>
  );
}