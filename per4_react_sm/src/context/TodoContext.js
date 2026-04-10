import { createContext, useState, useContext } from 'react';

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('normal');
  const [filter, setFilter] = useState('semua');

  const addTodo = () => {
    if (input.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: input,
      priority,
      done: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    setInput('');
  };

  const toggleDone = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'semua') return true;
    if (filter === 'selesai') return t.done;
    if (filter === 'belum') return !t.done;
    return true;
  });

  return (
    <TodoContext.Provider value={{
      todos, input, setInput, priority, setPriority,
      filter, setFilter, addTodo, toggleDone, deleteTodo, filteredTodos
    }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  return useContext(TodoContext);
}