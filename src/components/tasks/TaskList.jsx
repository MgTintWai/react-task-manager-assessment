import TaskItem from "./TaskItem"

export default function TaskList({ tasks, onToggle }) {
  if (!tasks.length) {
    return (
      <p className="text-center text-gray-500">
        No tasks yet.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
