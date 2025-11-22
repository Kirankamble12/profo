import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function DashboardContent() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const items = [
    {
      title: 'Notes',
      path: '/note',
      content: 'Meeting notes, grocery list, React tips and daily journal entries.',
    },
    {
      title: 'Tasks',
      path: '/tasks',
      content: 'Finish dashboard UI, integrate API, write unit tests.',
    },
    {
      title: 'Posts',
      path: '/post',
      content: 'Welcome blog, React vs Vue comparison, productivity hacks.',
    },
  ];

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filter === 'all' || item.title.toLowerCase() === filter;

    return matchesSearch && matchesFilter;
  });

  const handleNavigate = (item) => {
    navigate(item.path, { state: { searchTerm } });
  };

  return (
    <div className="p-6">
      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 p-2 border rounded shadow-sm"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-1/4 p-2 border rounded shadow-sm"
        >
          <option value="all">All</option>
          <option value="notes">Notes</option>
          <option value="tasks">Tasks</option>
          <option value="posts">Posts</option>
        </select>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item.title}
              onClick={() => handleNavigate(item)}
              className="bg-white p-4 rounded shadow cursor-pointer hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.content}</p>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            No matching items found.
          </div>
        )}
      </div>
    </div>
  );
}