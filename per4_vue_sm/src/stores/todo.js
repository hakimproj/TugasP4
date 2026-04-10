import { defineStore } from 'pinia';

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
    input: '',
    priority: 'normal',
    filter: 'semua',
  }),
  getters: {
    filteredTodos(state) {
      if (state.filter === 'selesai') return state.todos.filter((t) => t.done);
      if (state.filter === 'belum') return state.todos.filter((t) => !t.done);
      return state.todos;
    },
    totalSelesai(state) { return state.todos.filter((t) => t.done).length; },
    totalBelum(state) { return state.todos.filter((t) => !t.done).length; },
  },
  actions: {
    addTodo() {
      if (this.input.trim() === '') return;
      this.todos.push({ id: Date.now(), text: this.input, priority: this.priority, done: false });
      this.input = '';
    },
    toggleDone(id) {
      const todo = this.todos.find((t) => t.id === id);
      if (todo) todo.done = !todo.done;
    },
    deleteTodo(id) {
      this.todos = this.todos.filter((t) => t.id !== id);
    },
    setFilter(f) { this.filter = f; },
  },
});