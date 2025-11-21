// src/App.jsx
import React from 'react';
import AddTodo from './feature/todos/AddTodo.jsx';
import TodoList from './feature/todos/TodoList.jsx';

export default function App() {
  return (
    <div>
      <h1>Мои задачи</h1>
      <AddTodo />
      <TodoList />
    </div>
  );
}