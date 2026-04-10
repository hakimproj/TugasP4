<template>
  <button @click="counter.increment()">Tambah</button>
</template>

<script>
import { useCounterStore } from '../stores/hitung';
import { defineComponent } from 'vue';

export default defineComponent({
  setup() {
    const counter = useCounterStore();
    return { counter };
  }
});
</script>