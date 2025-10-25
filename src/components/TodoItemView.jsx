import { Check, Edit2, Trash2 } from 'lucide-react';

export default function TodoItemView({ todo, onToggle, onEdit, onDelete }) {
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