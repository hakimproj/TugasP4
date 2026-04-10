<template>
  <div style="margin-bottom: 12px;">
    <button
      v-for="opt in ['semua','belum','selesai']" :key="opt"
      @click="store.setFilter(opt)"
      :style="{
        marginRight: '8px', padding: '6px 14px', fontSize: '13px',
        backgroundColor: store.filter === opt ? '#555' : '#eee',
        color: store.filter === opt ? 'white' : '#333',
        border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer'
      }"
    >
      {{ opt.charAt(0).toUpperCase() + opt.slice(1) }}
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