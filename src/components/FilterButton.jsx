export default function FilterButton({ active, onClick, count, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
        active
          ? "bg-gradient-to-r from-[#00FFC4] to-[#00d4a0] text-[#0a0b0d] shadow-lg shadow-[#00FFC4]/20"
          : "text-[#8a8d97] hover:text-[#F9F9F9] hover:bg-[#2a2d35]/50"
      }`}
    >
      {children} <span className="opacity-70">({count})</span>
    </button>
  );
}
