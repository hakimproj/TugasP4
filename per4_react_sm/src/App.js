import { TodoProvider } from './context/TodoContext';
import TodoInput from './components/TodoInput';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import TodoSummary from './components/TodoSummary';

export default function App() {
  return (
    <TodoProvider>
      <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
        <h2 style={{ marginBottom: '20px', fontWeight: '500' }}>Todo List</h2>
        <TodoInput />
        <TodoFilter />
        <TodoList />
        <TodoSummary />
      </div>
    </TodoProvider>
  );
}