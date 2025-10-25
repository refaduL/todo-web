import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

export default function TodoList({ todos, filteredTodos, editingId, onToggle, onEdit, onSaveEdit, onCancelEdit, onDelete, filter }) {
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