import styled from 'styled-components';

const StyledInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  margin-bottom: 12px;
`;

export default function Input(props) {
  return <StyledInput {...props} />;
}