export default function TaskItem({ task, onToggle }) {
  return (
    <li className="flex items-center justify-between bg-white p-4 rounded-lg shadow">
      <span className={`${task.completed ? "line-through text-gray-400" : ""}`}>
        {task.title}
      </span>

      {/* Toggle switch with tooltip */}
      <div className="relative group">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="sr-only peer"
          />
          {/* Track */}
          <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-600 transition-colors"></div>
          {/* Thumb */}
          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transform peer-checked:translate-x-5 transition-transform"></div>
        </label>

        {/* Tooltip */}
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded bg-gray-700 text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {task.completed ? "Mark as incomplete" : "Mark as completed"}
        </span>
      </div>
    </li>
  );
}
