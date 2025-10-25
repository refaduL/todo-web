import { useState } from 'react';
import { Check, X } from 'lucide-react';

export default function TodoItemEdit({ text, onSave, onCancel }) {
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