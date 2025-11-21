import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos, toggleTodo } from './todosSlice.jsx';

export default function TodoList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.todos);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <p>Загрузка задач...</p>;
  if (status === 'failed') return <p>Ошибка: {error}</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {items.map(todo => (
        <li
          key={todo.id}
          onClick={() => dispatch(toggleTodo(todo.id))}
          style={{
            padding: '8px',
            margin: '4px 0',
            cursor: 'pointer',
            textDecoration: todo.completed ? 'line-through' : 'none',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px'
          }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
}