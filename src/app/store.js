import { configureStore } from "@reduxjs/toolkit";
// import CounterReducer from "../app/feature/counter/counterSlice";
import postsReducer from "../app/feature/posts/postsSlice";
import usersReducer from "../app/feature/users/userSlice";

export const store = configureStore({
  reducer: {
    // counter: CounterReducer,
    posts: postsReducer,
    users: usersReducer,
  },
});
