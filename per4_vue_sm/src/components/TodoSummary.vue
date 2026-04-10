<template>
  <div style="margin-top: 16px; font-size: 13px; color: #777;
              border-top: 1px solid #eee; padding-top: 12px;">
    Total: {{ store.todos.length }} tugas &nbsp;|&nbsp;
    Selesai: {{ store.totalSelesai }} &nbsp;|&nbsp;
    Belum: {{ store.totalBelum }}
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