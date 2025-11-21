import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Асинхронное действие: имитация загрузки задач
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  await new Promise(resolve => setTimeout(resolve, 800)); // имитация задержки сети
  return [
    { id: 1, text: 'Изучить Redux', completed: false },
    { id: 2, text: 'Написать практическую работу', completed: true },
  ];
});

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(todo => todo.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { addTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;