import { useState, useEffect } from 'react';
import { Trash2, Check } from 'lucide-react';

export default function TodoAppHome() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const todoText = input.trim();
    if (todoText.length > 0) {
      setTodos([...todos, { text: todoText, completed: false }]);
      setInput('');
    }
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#101114] flex flex-col items-center px-2.5 py-2.5">
      <h1 className="mt-12 sm:mt-24 mb-5 text-[15vw] sm:text-7xl font-extrabold uppercase text-center text-[#00FFC4]">
        Todo App
      </h1>
      
      <div className="w-full max-w-[700px] flex flex-col gap-2.5">
        <div className="relative flex flex-col sm:flex-row gap-2.5 sm:gap-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo(e)}
            placeholder="write anything and hit enter to add"
            autoComplete="off"
            className="box-border w-full px-5 py-3 bg-transparent border-2 border-[#4A4D57] rounded-full text-[#F9F9F9] text-base caret-[#00FFC4] focus:outline-none font-[inherit]"
          />
          <button
            onClick={addTodo}
            className="sm:absolute sm:top-0 sm:right-0 sm:h-full bg-[#00FFC4] px-[30px] py-[15px] sm:py-0 rounded-full font-semibold text-[#101114] hover:bg-[#00e6b0] transition-colors cursor-pointer border-none"
          >
            ADD
          </button>
        </div>

        <ul className="flex flex-col">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="mb-2.5 px-4 bg-[#1C1D20] rounded-[15px] flex items-center"
            >
              <input
                type="checkbox"
                id={`todo-${index}`}
                checked={todo.completed}
                onChange={() => toggleTodo(index)}
                className="hidden"
              />
              <label
                htmlFor={`todo-${index}`}
                className={`min-w-[20px] min-h-[20px] border-2 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer transition-all duration-200 ${
                  todo.completed ? 'bg-[#00FFC4] border-[#00FFC4]' : 'border-[#00FFC4]'
                }`}
              >
                {todo.completed && <Check size={16} className="text-[#1C1D20]" strokeWidth={3} />}
              </label>
              <label
                htmlFor={`todo-${index}`}
                className={`flex-grow py-[15px] pl-[15px] pr-0 text-base cursor-pointer transition-all duration-200 ${
                  todo.completed ? 'line-through text-[#4A4D57]' : 'text-[#F9F9F9]'
                }`}
              >
                {todo.text}
              </label>
              <button
                onClick={() => deleteTodo(index)}
                className="p-[3px] flex items-center justify-center bg-transparent border-none cursor-pointer group"
              >
                <Trash2 size={24} className="text-[#4A4D57] transition-all duration-200 group-hover:text-[#ff0033]" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}