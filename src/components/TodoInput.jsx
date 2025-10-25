import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input.trim());
      setInput("");
    }
  };

  return (
    <div className="relative flex flex-col sm:flex-row gap-3 sm:gap-0">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
        placeholder="What needs to be done?"
        autoComplete="off"
        className="box-border w-full px-6 py-4 bg-[#1C1D20]/80 backdrop-blur-sm border-2 border-[#2a2d35] rounded-2xl sm:rounded-full text-[#F9F9F9] text-base sm:text-lg caret-[#00FFC4] focus:outline-none focus:border-[#00FFC4]/50 transition-all duration-300 placeholder:text-[#4A4D57]"
      />
      <button
        onClick={handleSubmit}
        className="sm:absolute sm:top-0 sm:right-0 sm:h-full bg-gradient-to-r from-[#00FFC4] to-[#00d4a0] px-8 py-4 sm:py-0 rounded-2xl sm:rounded-full font-bold text-[#0a0b0d] hover:shadow-lg hover:shadow-[#00FFC4]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer border-none"
      >
        ADD
      </button>
    </div>
  );
}