<template>
  <div style="margin-bottom: 16px;">
    <input
      v-model="store.input"
      @keydown.enter="store.addTodo()"
      placeholder="Tambah tugas baru..."
      style="width: 70%; padding: 8px; font-size: 14px;
             border: 1px solid #ccc; border-radius: 4px; margin-right: 8px;"
    />
    <button @click="store.addTodo()"
      style="padding: 8px 16px; font-size: 14px; background-color: #555;
             color: white; border: none; border-radius: 4px; cursor: pointer;">
      Tambah
    </button>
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