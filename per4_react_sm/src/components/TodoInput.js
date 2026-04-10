import { useTodo } from '../context/TodoContext';

export default function TodoInput() {
  const { input, setInput, addTodo } = useTodo();

  return (
    <div style={{ marginBottom: '16px' }}>
      <input
        type="text"
        placeholder="Tambah tugas baru..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        style={{
          width: '70%', padding: '8px', fontSize: '14px',
          border: '1px solid #ccc', borderRadius: '4px', marginRight: '8px'
        }}
      />
      <button
        onClick={addTodo}
        style={{
          padding: '8px 16px', fontSize: '14px',
          backgroundColor: '#555', color: 'white',
          border: 'none', borderRadius: '4px', cursor: 'pointer'
        }}
      >
        Tambah
      </button>
    </div>
  );
}