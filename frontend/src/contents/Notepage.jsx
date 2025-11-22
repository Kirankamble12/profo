import { useState } from 'react';

export default function NotesPage() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Meeting with Client',
      content: 'Discuss project milestones and deliverables. Prepare slides.',
      date: '2025-11-20',
    },
    {
      id: 2,
      title: 'Grocery List',
      content: 'Milk, eggs, bread, spinach, and coffee.',
      date: '2025-11-18',
    },
    {
      id: 3,
      title: 'React Tips',
      content: 'Use useMemo for expensive calculations. Avoid prop drilling.',
      date: '2025-11-15',
    },
  ]);

  const [newNote, setNewNote] = useState({ title: '', content: '' });

  const handleAddNote = () => {
    if (!newNote.title.trim() || !newNote.content.trim()) return;

    const noteToAdd = {
      id: Date.now(),
      title: newNote.title,
      content: newNote.content,
      date: new Date().toISOString().split('T')[0],
    };

    setNotes((prev) => [noteToAdd, ...prev]);
    setNewNote({ title: '', content: '' });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">📝 My Notes</h2>

      {/* Add Note Form */}
      <div className="bg-white p-4 rounded shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Add a New Note</h3>
        <input
          type="text"
          placeholder="Title"
          value={newNote.title}
          onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <textarea
          placeholder="Content"
          value={newNote.content}
          onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
          className="w-full mb-3 p-2 border rounded h-24"
        />
        <button
          onClick={handleAddNote}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Note
        </button>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-white p-4 rounded shadow hover:shadow-md transition"
          >
            <h4 className="text-lg font-semibold mb-2">{note.title}</h4>
            <p className="text-gray-700 mb-2">{note.content}</p>
            <p className="text-sm text-gray-400">📅 {note.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}