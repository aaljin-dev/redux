import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, name: "BalaChandra" },
  { id: 2, name: "Dav Gray" },
  { id: 3, name: "Nova" },
];

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
});

export const selectAllUsers = (state) => state.users;

export default usersSlice.reducer;
