import styled from 'styled-components';
import type { LogEntry } from '../types/board';
import LogItem from './LogItem';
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
  width: 420px;
  max-height: 70vh;
  overflow-y: auto;
  background: white;
  border-radius: 14px;
  padding: 20px;
`;

interface LoggerModalProps {
  logs: LogEntry[];
  onClose: () => void;
}

export default function LoggerModal({ logs, onClose }: LoggerModalProps) {
  return (
    <Overlay>
      <Box>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <h3 style={{ margin: 0 }}>작업 로그</h3>
          <ActionButton type="button" onClick={onClose}>
            닫기
          </ActionButton>
        </div>

        {logs.length === 0 ? (
          <p>아직 기록된 로그가 없습니다.</p>
        ) : (
          logs.map((log) => <LogItem key={log.id} log={log} />)
        )}
      </Box>
    </Overlay>
  );
}