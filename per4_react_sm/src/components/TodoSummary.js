import { useTodo } from '../context/TodoContext';

export default function TodoSummary() {
  const { todos } = useTodo();
  const selesai = todos.filter((t) => t.done).length;
  const belum = todos.filter((t) => !t.done).length;

  return (
    <div style={{
      marginTop: '16px', fontSize: '13px', color: '#777',
      borderTop: '1px solid #eee', paddingTop: '12px'
    }}>
      Total: {todos.length} tugas &nbsp;|&nbsp;
      Selesai: {selesai} &nbsp;|&nbsp;
      Belum: {belum}
    </div>
  );
}