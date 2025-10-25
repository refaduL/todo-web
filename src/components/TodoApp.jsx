import { useState } from "react";
import useFilter from "../hooks/useFilters";
import useTodos from "../hooks/useTodos";
import FilterControls from "./FilterControls";
import Footer from "./Footer";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function TodoApp() {
  const {
    todos,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    clearCompleted,
    toggleAll,
  } = useTodos();
  const { filter, setFilter, filteredTodos, activeCount, completedCount } =
    useFilter(todos);

  const [editingId, setEditingId] = useState(null);

  const handleStartEdit = (id, text) => {
    setEditingId(id);
  };

  const handleSaveEdit = (id, text) => {
    editTodo(id, text);
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDeleteTodo = (id) => {
    deleteTodo(id);
    if (editingId === id) setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0b0d] via-[#101114] to-[#1a1b1f] flex flex-col items-center px-4 py-6">
      <h1 className="mt-16 sm:mt-24 mb-8 text-5xl sm:text-6xl md:text-7xl font-black uppercase text-center bg-gradient-to-r from-[#00FFC4] to-[#00d4a0] bg-clip-text text-transparent tracking-tight">
        DoToDo
      </h1>

      <div className="w-full max-w-[700px] flex flex-col gap-4">
        <TodoInput onAdd={addTodo} />

        <FilterControls
          filter={filter}
          setFilter={setFilter}
          todos={todos}
          activeCount={activeCount}
          completedCount={completedCount}
          onToggleAll={toggleAll}
          onClearCompleted={clearCompleted}
        />

        <TodoList
          todos={todos}
          filteredTodos={filteredTodos}
          editingId={editingId}
          onToggle={toggleTodo}
          onEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={handleCancelEdit}
          onDelete={handleDeleteTodo}
          filter={filter}
        />

        <Footer activeCount={activeCount} totalCount={todos.length} />
      </div>
    </div>
  );
}
