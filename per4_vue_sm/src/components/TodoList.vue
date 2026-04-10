<template>
  <div>
    <p v-if="store.filteredTodos.length === 0"
       style="color: #999; font-size: 14px;">Tidak ada tugas.</p>
    <ul v-else style="list-style: none; padding: 0;">
      <li v-for="todo in store.filteredTodos" :key="todo.id"
          style="display: flex; align-items: center; justify-content: space-between;
                 padding: 8px 0; border-bottom: 1px solid #eee;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <input type="checkbox" :checked="todo.done" @change="store.toggleDone(todo.id)" />
          <span :style="{
            fontSize: '14px',
            textDecoration: todo.done ? 'line-through' : 'none',
            color: todo.done ? '#aaa' : (todo.priority === 'tinggi' ? '#c0392b' : todo.priority === 'rendah' ? '#888' : '#333')
          }">{{ todo.text }}</span>
          <span style="font-size: 11px; color: #999;
                       border: 1px solid #ddd; border-radius: 4px; padding: 1px 6px;">
            {{ todo.priority }}
          </span>
        </div>
        <button @click="store.deleteTodo(todo.id)"
          style="font-size: 12px; color: #999; background: none; border: none; cursor: pointer;">
          hapus
        </button>
      </li>
    </ul>
  </div>
</template>

<script>
import { useTodoStore } from '../stores/todo';
import { defineComponent } from 'vue';

export default defineComponent({
  setup() {
    const store = useTodoStore();
    return { store };
  }
});
</script>