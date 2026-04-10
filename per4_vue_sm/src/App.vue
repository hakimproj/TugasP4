<template>
  <div style="padding: 40px; max-width: 600px; margin: 0 auto; font-family: sans-serif;">
    <h2 style="margin-bottom: 20px; font-weight: 500;">Todo List</h2>
    <TodoInput />
    <TodoFilter />
    <TodoList />
    <TodoSummary />
  </div>
</template>

<script>
import TodoInput from './components/TodoInput.vue';
import TodoFilter from './components/TodoFilter.vue';
import TodoList from './components/TodoList.vue';
import TodoSummary from './components/TodoSummary.vue';

export default {
  components: { TodoInput, TodoFilter, TodoList, TodoSummary }
};
</script>