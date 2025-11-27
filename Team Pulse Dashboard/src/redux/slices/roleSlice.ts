import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RoleState {
  currentRole: 'lead' | 'member';
  currentUserId: string;
}

const initialState: RoleState = {
  currentRole: 'member',
  currentUserId: '1',
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    switchRole: (state, action: PayloadAction<'lead' | 'member'>) => {
      state.currentRole = action.payload;
    },
    setCurrentUser: (state, action: PayloadAction<string>) => {
      state.currentUserId = action.payload;
    },
  },
});

export const { switchRole, setCurrentUser } = roleSlice.actions;
export default roleSlice.reducer;
