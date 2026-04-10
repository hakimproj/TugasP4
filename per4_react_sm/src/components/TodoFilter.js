import { useTodo } from '../context/TodoContext';

export default function TodoFilter() {
  const { filter, setFilter } = useTodo();
  const options = ['semua', 'belum', 'selesai'];

  return (
    <div style={{ marginBottom: '12px' }}>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => setFilter(opt)}
          style={{
            marginRight: '8px', padding: '6px 14px', fontSize: '13px',
            backgroundColor: filter === opt ? '#555' : '#eee',
            color: filter === opt ? 'white' : '#333',
            border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer'
          }}
        >
          {opt.charAt(0).toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  );
}