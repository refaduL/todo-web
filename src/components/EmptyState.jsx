export default function EmptyState({ filter, hasAnyTodos }) {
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