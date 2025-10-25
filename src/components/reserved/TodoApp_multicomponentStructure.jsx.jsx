import { useState, useEffect } from 'react';
import { Trash2, Check, Edit2, X, CheckCheck } from 'lucide-react';

// TodoInput Component
function TodoInput({ input, setInput, onAdd }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd();
  };

  return (
    <div className="relative flex flex-col sm:flex-row gap-3 sm:gap-0">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
        placeholder="What needs to be done?"
        autoComplete="off"
        className="box-border w-full px-6 py-4 bg-[#1C1D20]/80 backdrop-blur-sm border-2 border-[#2a2d35] rounded-2xl sm:rounded-full text-[#F9F9F9] text-base sm:text-lg caret-[#00FFC4] focus:outline-none focus:border-[#00FFC4]/50 transition-all duration-300 placeholder:text-[#4A4D57]"
      />
      <button
        onClick={onAdd}
        className="sm:absolute sm:top-0 sm:right-0 sm:h-full bg-gradient-to-r from-[#00FFC4] to-[#00d4a0] px-8 py-4 sm:py-0 rounded-2xl sm:rounded-full font-bold text-[#0a0b0d] hover:shadow-lg hover:shadow-[#00FFC4]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer border-none"
      >
        ADD
      </button>
    </div>
  );
}

// FilterButton Component
function FilterButton({ active, onClick, count, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
        active 
          ? 'bg-gradient-to-r from-[#00FFC4] to-[#00d4a0] text-[#0a0b0d] shadow-lg shadow-[#00FFC4]/20' 
          : 'text-[#8a8d97] hover:text-[#F9F9F9] hover:bg-[#2a2d35]/50'
      }`}
    >
      {children} <span className="opacity-70">({count})</span>
    </button>
  );
}

// FilterControls Component
function FilterControls({ 
  filter, 
  setFilter, 
  todos, 
  activeCount, 
  completedCount, 
  onToggleAll, 
  onClearCompleted 
}) {
  if (todos.length === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 bg-[#1C1D20]/60 backdrop-blur-sm rounded-2xl border border-[#2a2d35]">
      <div className="flex gap-2">
        <FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')} 
          count={todos.length}
        >
          All
        </FilterButton>
        <FilterButton 
          active={filter === 'active'} 
          onClick={() => setFilter('active')} 
          count={activeCount}
        >
          Active
        </FilterButton>
        <FilterButton 
          active={filter === 'completed'} 
          onClick={() => setFilter('completed')} 
          count={completedCount}
        >
          Done
        </FilterButton>
      </div>
      
      <div className="flex gap-2 text-sm">
        {todos.length > 0 && (
          <button
            onClick={onToggleAll}
            className="px-4 py-2 rounded-xl text-[#8a8d97] hover:text-[#00FFC4] hover:bg-[#2a2d35]/50 transition-all duration-200 flex items-center gap-2 font-medium"
            title="Toggle all"
          >
            <CheckCheck size={16} />
            <span className="hidden sm:inline">Toggle All</span>
          </button>
        )}
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="px-4 py-2 rounded-xl text-[#8a8d97] hover:text-[#ff0033] hover:bg-[#2a2d35]/50 transition-all duration-200 font-medium"
          >
            Clear Done
          </button>
        )}
      </div>
    </div>
  );
}

// EmptyState Component
function EmptyState({ filter, hasAnyTodos }) {
  if (hasAnyTodos && filter !== 'all') {
    return (
      <div className="text-center py-16 px-4">
        <div className="text-6xl mb-4">
          {filter === 'active' ? '✅' : '🎉'}
        </div>
        <p className="text-xl font-semibold text-[#F9F9F9] mb-2">
          {filter === 'active' ? 'All done!' : 'No completed tasks'}
        </p>
        <p className="text-sm text-[#6a6d77]">
          {filter === 'active' ? 'Great job finishing everything!' : 'Complete some tasks to see them here'}
        </p>
      </div>
    );
  }

  if (!hasAnyTodos) {
    return (
      <div className="text-center py-16 px-4">
        <div className="text-6xl mb-4">📝</div>
        <p className="text-xl font-semibold text-[#F9F9F9] mb-2">No tasks yet</p>
        <p className="text-sm text-[#6a6d77]">Add your first task above to get started</p>
      </div>
    );
  }

  return null;
}

// TodoItemEdit Component
function TodoItemEdit({ text, onSave, onCancel }) {
  const [editText, setEditText] = useState(text);

  const handleSave = () => {
    if (editText.trim().length > 0) {
      onSave(editText.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') onCancel();
  };

  return (
    <>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-grow py-3 px-4 bg-[#0a0b0d] border-2 border-[#00FFC4] rounded-xl text-[#F9F9F9] text-base sm:text-lg caret-[#00FFC4] focus:outline-none my-2 font-medium"
        autoFocus
      />
      <div className="flex gap-1 ml-2">
        <button
          onClick={handleSave}
          className="p-2 flex items-center justify-center bg-[#00FFC4]/10 border-none cursor-pointer rounded-lg hover:bg-[#00FFC4]/20 transition-all duration-200"
          title="Save (Enter)"
        >
          <Check size={20} className="text-[#00FFC4]" strokeWidth={2.5} />
        </button>
        <button
          onClick={onCancel}
          className="p-2 flex items-center justify-center bg-[#ff0033]/10 border-none cursor-pointer rounded-lg hover:bg-[#ff0033]/20 transition-all duration-200"
          title="Cancel (Esc)"
        >
          <X size={20} className="text-[#ff0033]" strokeWidth={2.5} />
        </button>
      </div>
    </>
  );
}

// TodoItemView Component
function TodoItemView({ todo, onToggle, onEdit, onDelete }) {
  return (
    <>
      <input
        type="checkbox"
        id={`todo-${todo.id}`}
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="hidden"
      />
      <label
        htmlFor={`todo-${todo.id}`}
        className={`min-w-[24px] min-h-[24px] border-2 rounded-lg flex items-center justify-center flex-shrink-0 cursor-pointer transition-all duration-300 ${
          todo.completed 
            ? 'bg-gradient-to-br from-[#00FFC4] to-[#00d4a0] border-[#00FFC4] shadow-lg shadow-[#00FFC4]/20' 
            : 'border-[#4A4D57] hover:border-[#00FFC4] hover:bg-[#00FFC4]/5'
        }`}
      >
        {todo.completed && <Check size={16} className="text-[#0a0b0d]" strokeWidth={3} />}
      </label>
      <label
        htmlFor={`todo-${todo.id}`}
        className={`flex-grow py-4 px-4 text-base sm:text-lg cursor-pointer transition-all duration-300 font-medium ${
          todo.completed ? 'line-through text-[#5a5d67]' : 'text-[#e9e9f0]'
        }`}
      >
        {todo.text}
      </label>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onEdit(todo.id, todo.text)}
          className="p-2 flex items-center justify-center bg-transparent border-none cursor-pointer rounded-lg hover:bg-[#2a2d35] transition-all duration-200"
          title="Edit"
        >
          <Edit2 size={18} className="text-[#6a6d77] hover:text-[#00FFC4] transition-colors duration-200" />
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="p-2 flex items-center justify-center bg-transparent border-none cursor-pointer rounded-lg hover:bg-[#2a2d35] transition-all duration-200"
          title="Delete"
        >
          <Trash2 size={18} className="text-[#6a6d77] hover:text-[#ff0033] transition-colors duration-200" />
        </button>
      </div>
    </>
  );
}

// TodoItem Component
function TodoItem({ todo, isEditing, onToggle, onEdit, onSaveEdit, onCancelEdit, onDelete }) {
  return (
    <li className="group px-5 py-1 bg-[#1C1D20]/80 backdrop-blur-sm rounded-2xl flex items-center border border-[#2a2d35] hover:border-[#3a3d45] transition-all duration-200 hover:shadow-lg hover:shadow-black/20">
      {isEditing ? (
        <TodoItemEdit 
          text={todo.text}
          onSave={onSaveEdit}
          onCancel={onCancelEdit}
        />
      ) : (
        <TodoItemView 
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
    </li>
  );
}

// TodoList Component
function TodoList({ todos, filteredTodos, editingId, onToggle, onEdit, onSaveEdit, onCancelEdit, onDelete, filter }) {
  if (filteredTodos.length === 0) {
    return <EmptyState filter={filter} hasAnyTodos={todos.length > 0} />;
  }

  return (
    <ul className="flex flex-col gap-2">
      {filteredTodos.map((todo) => (
        <TodoItem 
          key={todo.id}
          todo={todo}
          isEditing={editingId === todo.id}
          onToggle={onToggle}
          onEdit={onEdit}
          onSaveEdit={(text) => onSaveEdit(todo.id, text)}
          onCancelEdit={onCancelEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

// Footer Component
function Footer({ activeCount, totalCount }) {
  if (totalCount === 0) return null;

  return (
    <div className="text-center text-sm text-[#6a6d77] mt-2">
      <p>
        {activeCount === 0 
          ? '🎉 All tasks completed!' 
          : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`
        }
      </p>
    </div>
  );
}

// Custom Hook for Todo Logic
function useTodos() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const todoText = text.trim();
    if (todoText.length > 0) {
      setTodos([...todos, { 
        id: Date.now() + Math.random(), // Unique ID
        text: todoText, 
        completed: false 
      }]);
      return true;
    }
    return false;
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const editTodo = (id, text) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const toggleAll = () => {
    const allCompleted = todos.every(todo => todo.completed);
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })));
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    clearCompleted,
    toggleAll
  };
}

// Custom Hook for Filtering
function useFilter(todos) {
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  return {
    filter,
    setFilter,
    filteredTodos,
    activeCount,
    completedCount
  };
}

// Main App Component
export default function TodoApp_multicomponentStructure() {
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo, clearCompleted, toggleAll } = useTodos();
  const { filter, setFilter, filteredTodos, activeCount, completedCount } = useFilter(todos);
  
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleAddTodo = () => {
    if (addTodo(input)) {
      setInput('');
    }
  };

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
        Todo App
      </h1>
      
      <div className="w-full max-w-[700px] flex flex-col gap-4">
        <TodoInput 
          input={input}
          setInput={setInput}
          onAdd={handleAddTodo}
        />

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

        <Footer 
          activeCount={activeCount}
          totalCount={todos.length}
        />
      </div>
    </div>
  );
}