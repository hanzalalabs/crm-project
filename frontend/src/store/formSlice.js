import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  hcp_name: '',
  date: '',
  time: '',
  topics: '',
  sentiment: 'Neutral',
  outcomes: '',
};

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    updateForm: (state, action) => {
      return { ...state, ...action.payload };
    },
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    }
  },
});

export const { updateForm, updateField } = formSlice.actions;
export default formSlice.reducer;