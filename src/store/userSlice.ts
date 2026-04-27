import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type UserRole = 'admin' | 'manager' | 'viewer';

export interface UserState {
  name: string;
  role: UserRole;
}

const initialState: UserState = {
  name: 'Nguyen Van A',
  role: 'manager',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setRole(state, action: PayloadAction<UserRole>) {
      state.role = action.payload;
    },
    setName(state, action: PayloadAction<string>) {
      state.name = action.payload;
    },
  },
});

export const { setRole, setName } = userSlice.actions;
export default userSlice.reducer;
