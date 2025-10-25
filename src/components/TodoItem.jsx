import TodoItemEdit from './TodoItemEdit';
import TodoItemView from './TodoItemView';

export default function TodoItem({ todo, isEditing, onToggle, onEdit, onSaveEdit, onCancelEdit, onDelete }) {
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