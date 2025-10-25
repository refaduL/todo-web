import { CheckCheck } from "lucide-react";
import FilterButton from "./FilterButton";

export default function FilterControls({
  filter,
  setFilter,
  todos,
  activeCount,
  completedCount,
  onToggleAll,
  onClearCompleted,
}) {
  if (todos.length === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 bg-[#1C1D20]/60 backdrop-blur-sm rounded-2xl border border-[#2a2d35]">
      <div className="flex gap-2">
        <FilterButton
          active={filter === "all"}
          onClick={() => setFilter("all")}
          count={todos.length}
        >
          All
        </FilterButton>
        <FilterButton
          active={filter === "active"}
          onClick={() => setFilter("active")}
          count={activeCount}
        >
          Active
        </FilterButton>
        <FilterButton
          active={filter === "completed"}
          onClick={() => setFilter("completed")}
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
