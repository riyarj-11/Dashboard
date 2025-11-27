import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Status = 'Working' | 'Break' | 'Meeting' | 'Offline';

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  progress: number;
  completed: boolean;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  photo: string;
  status: Status;
  tasks: Task[];
  lastActivity: number;
}

interface MembersState {
  members: Member[];
}

const initialState: MembersState = {
  members: [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@company.com',
      photo: 'https://randomuser.me/api/portraits/men/1.jpg',
      status: 'Working',
      tasks: [],
      lastActivity: Date.now(),
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      photo: 'https://randomuser.me/api/portraits/women/2.jpg',
      status: 'Meeting',
      tasks: [],
      lastActivity: Date.now(),
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike.johnson@company.com',
      photo: 'https://randomuser.me/api/portraits/men/3.jpg',
      status: 'Break',
      tasks: [],
      lastActivity: Date.now(),
    },
    {
      id: '4',
      name: 'Sarah Williams',
      email: 'sarah.williams@company.com',
      photo: 'https://randomuser.me/api/portraits/women/4.jpg',
      status: 'Working',
      tasks: [],
      lastActivity: Date.now(),
    },
    {
      id: '5',
      name: 'David Brown',
      email: 'david.brown@company.com',
      photo: 'https://randomuser.me/api/portraits/men/5.jpg',
      status: 'Offline',
      tasks: [],
      lastActivity: Date.now(),
    },
  ],
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    updateMemberStatus: (
      state,
      action: PayloadAction<{ memberId: string; status: Status }>
    ) => {
      const member = state.members.find((m) => m.id === action.payload.memberId);
      if (member) {
        member.status = action.payload.status;
        member.lastActivity = Date.now();
      }
    },
    assignTask: (
      state,
      action: PayloadAction<{ memberId: string; task: Omit<Task, 'id'> }>
    ) => {
      const member = state.members.find((m) => m.id === action.payload.memberId);
      if (member) {
        const newTask: Task = {
          ...action.payload.task,
          id: Date.now().toString(),
        };
        member.tasks.push(newTask);
      }
    },
    updateTaskProgress: (
      state,
      action: PayloadAction<{ memberId: string; taskId: string; progress: number }>
    ) => {
      const member = state.members.find((m) => m.id === action.payload.memberId);
      if (member) {
        const task = member.tasks.find((t) => t.id === action.payload.taskId);
        if (task) {
          task.progress = Math.max(0, Math.min(100, action.payload.progress));
          task.completed = task.progress === 100;
        }
      }
    },
    setMemberOffline: (state, action: PayloadAction<string>) => {
      const member = state.members.find((m) => m.id === action.payload);
      if (member && member.status !== 'Offline') {
        member.status = 'Offline';
      }
    },
  },
});

export const {
  updateMemberStatus,
  assignTask,
  updateTaskProgress,
  setMemberOffline,
} = membersSlice.actions;
export default membersSlice.reducer;
