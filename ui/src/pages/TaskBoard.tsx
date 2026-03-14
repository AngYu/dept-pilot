export function TaskBoard() {
  const columns = ["todo", "in_progress", "review", "done", "blocked"];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Task Board</h2>
      <div className="flex gap-4 overflow-x-auto">
        {columns.map((col) => (
          <div key={col} className="min-w-[220px] flex-1">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
              {col.replace("_", " ")}
            </h3>
            <div className="bg-gray-100 rounded-lg p-3 min-h-[300px]">
              <p className="text-xs text-gray-400">No tasks</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
