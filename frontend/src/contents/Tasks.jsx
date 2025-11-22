import { useState } from 'react';

export default function Tasks() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Finish Dashboard UI',
      description: 'Complete layout and styling for dashboard cards.',
      dueDate: '2025-11-22',
      status: 'Pending',
    },
    {
      id: 2,
      title: 'API Integration',
      description: 'Connect frontend to backend for notes and posts.',
      dueDate: '2025-11-23',
      status: 'In Progress',
    },
  ]);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    status: 'Pending',
  });

  const handleAddTask = () => {
    if (!newTask.title.trim() || !newTask.description.trim() || !newTask.dueDate.trim()) return;

    const taskToAdd = {
      id: Date.now(),
      ...newTask,
    };

    setTasks((prev) => [taskToAdd, ...prev]);
    setNewTask({ title: '', description: '', dueDate: '', status: 'Pending' });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">✅ Tasks</h2>

      {/* Add Task Form */}
      <div className="bg-white p-4 rounded shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Create a New Task</h3>
        <input
          type="text"
          placeholder="Title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <textarea
          placeholder="Description"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          className="w-full mb-3 p-2 border rounded h-24"
        />
        <input
          type="date"
          value={newTask.dueDate}
          onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <select
          value={newTask.status}
          onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button
          onClick={handleAddTask}
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
        >
          Add Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded shadow hover:shadow-md transition"
          >
            <h4 className="text-lg font-semibold mb-2">{task.title}</h4>
            <p className="text-gray-700 mb-2">{task.description}</p>
            <p className="text-sm text-gray-500">📅 Due: {task.dueDate}</p>
            <p className="text-sm text-gray-400">📌 Status: {task.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}