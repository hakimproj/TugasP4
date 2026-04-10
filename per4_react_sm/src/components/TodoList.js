import { useTodo } from '../context/TodoContext';

const priorityColor = { rendah: '#888', normal: '#333', tinggi: '#c0392b' };

export default function TodoList() {
  const { filteredTodos, toggleDone, deleteTodo } = useTodo();

  if (filteredTodos.length === 0) {
    return <p style={{ color: '#999', fontSize: '14px' }}>Tidak ada tugas.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {filteredTodos.map((todo) => (
        <li key={todo.id} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 0', borderBottom: '1px solid #eee'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleDone(todo.id)}
            />
            <span style={{
              fontSize: '14px',
              textDecoration: todo.done ? 'line-through' : 'none',
              color: todo.done ? '#aaa' : priorityColor[todo.priority]
            }}>
              {todo.text}
            </span>
            <span style={{
              fontSize: '11px', color: '#999',
              border: '1px solid #ddd', borderRadius: '4px', padding: '1px 6px'
            }}>
              {todo.priority}
            </span>
          </div>
          <button
            onClick={() => deleteTodo(todo.id)}
            style={{
              fontSize: '12px', color: '#999', background: 'none',
              border: 'none', cursor: 'pointer'
            }}
          >
            hapus
          </button>
        </li>
      ))}
    </ul>
  );
}