import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface FormValues {
  department: 'HR' | 'Sales' | 'Tech' | 'Finance';
  accessType: 'internal' | 'external';
  approval: boolean;
  salary: string;
  remark: string;
  managerNote: string;
}

export interface FormState {
  current: FormValues;
  submitted: boolean;
  errors: Record<string, string>;
}

const initialState: FormState = {
  current: {
    department: 'HR',
    accessType: 'internal',
    approval: false,
    salary: '',
    remark: '',
    managerNote: '',
  },
  submitted: false,
  errors: {},
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    updateField(
      state,
      action: PayloadAction<{ field: keyof FormValues; value: string | boolean }>,
    ) {
      const { field, value } = action.payload;
      state.current[field] = value as never;
      if (field === 'accessType' && value === 'external') {
        state.current.approval = false;
        state.current.remark = '';
      }
      if (field === 'approval' && value === false) {
        state.current.remark = '';
      }
    },
    setErrors(state, action: PayloadAction<Record<string, string>>) {
      state.errors = action.payload;
    },
    submitForm(state) {
      state.submitted = true;
      state.errors = {};
    },
    resetForm(state) {
      state.current = initialState.current;
      state.submitted = false;
      state.errors = {};
    },
  },
});

export const { updateField, setErrors, submitForm, resetForm } = formSlice.actions;
export default formSlice.reducer;
