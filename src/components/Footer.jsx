export default function Footer({ activeCount, totalCount }) {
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