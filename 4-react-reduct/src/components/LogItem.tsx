import styled from 'styled-components';
import type { LogEntry } from '../types/board';

const Wrapper = styled.div`
  padding: 10px 0;
  border-bottom: 1px solid #eceef5;
`;

const Message = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

const DateText = styled.div`
  font-size: 12px;
  color: #666;
  margin-top: 4px;
`;

interface LogItemProps {
  log: LogEntry;
}

export default function LogItem({ log }: LogItemProps) {
  return (
    <Wrapper>
      <Message>{log.message}</Message>
      <DateText>{log.createdAt}</DateText>
    </Wrapper>
  );
}