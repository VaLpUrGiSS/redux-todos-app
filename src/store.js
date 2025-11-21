// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './feature/todos/todosSlice.jsx';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});