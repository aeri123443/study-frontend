import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialBoards } from '../data/initialBoard';
import type { BoardItem, LogEntry } from '../types/board';

interface BoardState {
  boards: BoardItem[];
  logs: LogEntry[];
}

const initialState: BoardState = {
  boards: initialBoards,
  logs: [],
};

const nowText = () => new Date().toLocaleString();

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    addBoard: (state, action: PayloadAction<{ title: string }>) => {
      const newBoard: BoardItem = {
        id: `board-${Date.now()}`,
        title: action.payload.title,
        lists: [],
      };
      state.boards.push(newBoard);
      state.logs.unshift({
        id: `log-${Date.now()}`,
        message: `게시판 생성: ${action.payload.title}`,
        createdAt: nowText(),
      });
    },
    deleteBoard: (state, action: PayloadAction<{ boardId: string }>) => {
      const target = state.boards.find((board) => board.id === action.payload.boardId);
      state.boards = state.boards.filter((board) => board.id !== action.payload.boardId);

      state.logs.unshift({
        id: `log-${Date.now()}`,
        message: `게시판 삭제: ${target?.title ?? action.payload.boardId}`,
        createdAt: nowText(),
      });
    },
    editBoardTitle: (
      state,
      action: PayloadAction<{ boardId: string; title: string }>,
    ) => {
      const board = state.boards.find((item) => item.id === action.payload.boardId);
      if (!board) return;

      board.title = action.payload.title;
      state.logs.unshift({
        id: `log-${Date.now()}`,
        message: `게시판 수정: ${action.payload.title}`,
        createdAt: nowText(),
      });
    },
    addList: (
      state,
      action: PayloadAction<{ boardId: string; title: string }>,
    ) => {
      const board = state.boards.find((item) => item.id === action.payload.boardId);
      if (!board) return;

      board.lists.push({
        id: `list-${Date.now()}`,
        title: action.payload.title,
        tasks: [],
      });

      state.logs.unshift({
        id: `log-${Date.now()}`,
        message: `리스트 생성: ${action.payload.title}`,
        createdAt: nowText(),
      });
    },
    addTask: (
      state,
      action: PayloadAction<{ boardId: string; listId: string; content: string }>,
    ) => {
      const board = state.boards.find((item) => item.id === action.payload.boardId);
      const list = board?.lists.find((item) => item.id === action.payload.listId);
      if (!list) return;

      list.tasks.push({
        id: `task-${Date.now()}`,
        content: action.payload.content,
      });

      state.logs.unshift({
        id: `log-${Date.now()}`,
        message: `태스크 생성: ${action.payload.content}`,
        createdAt: nowText(),
      });
    },
    moveTask: (
      state,
      action: PayloadAction<{
        boardId: string;
        sourceListId: string;
        destinationListId: string;
        sourceIndex: number;
        destinationIndex: number;
      }>,
    ) => {
      const board = state.boards.find((item) => item.id === action.payload.boardId);
      if (!board) return;

      const sourceList = board.lists.find((item) => item.id === action.payload.sourceListId);
      const destinationList = board.lists.find(
        (item) => item.id === action.payload.destinationListId,
      );

      if (!sourceList || !destinationList) return;

      const [movedTask] = sourceList.tasks.splice(action.payload.sourceIndex, 1);
      if (!movedTask) return;

      destinationList.tasks.splice(action.payload.destinationIndex, 0, movedTask);

      state.logs.unshift({
        id: `log-${Date.now()}`,
        message: `태스크 이동: ${movedTask.content}`,
        createdAt: nowText(),
      });
    },
  },
});

export const {
  addBoard,
  deleteBoard,
  editBoardTitle,
  addList,
  addTask,
  moveTask,
} = boardSlice.actions;

export default boardSlice.reducer;