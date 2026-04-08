export interface TaskItem {
  id: string;
  content: string;
}

export interface ListItem {
  id: string;
  title: string;
  tasks: TaskItem[];
}

export interface BoardItem {
  id: string;
  title: string;
  lists: ListItem[];
}

export interface LogEntry {
  id: string;
  message: string;
  createdAt: string;
}

export interface UserState {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
}