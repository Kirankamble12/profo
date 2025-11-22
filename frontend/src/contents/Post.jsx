import { useState } from 'react';

export default function Post() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Welcome to the Blog',
      content: 'This is the first post on our platform. Stay tuned for updates!',
      author: 'Admin',
      date: '2025-11-20',
    },
    {
      id: 2,
      title: 'React vs Vue',
      content: 'A quick comparison between two popular frontend frameworks.',
      author: 'Kusum',
      date: '2025-11-19',
    },
  ]);

  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    author: '',
  });

  const handleAddPost = () => {
    if (!newPost.title.trim() || !newPost.content.trim() || !newPost.author.trim()) return;

    const postToAdd = {
      id: Date.now(),
      ...newPost,
      date: new Date().toISOString().split('T')[0],
    };

    setPosts((prev) => [postToAdd, ...prev]);
    setNewPost({ title: '', content: '', author: '' });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">📢 Posts</h2>

      {/* Add Post Form */}
      <div className="bg-white p-4 rounded shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Create a New Post</h3>
        <input
          type="text"
          placeholder="Title"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <textarea
          placeholder="Content"
          value={newPost.content}
          onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
          className="w-full mb-3 p-2 border rounded h-24"
        />
        <input
          type="text"
          placeholder="Author"
          value={newPost.author}
          onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <button
          onClick={handleAddPost}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add Post
        </button>
      </div>

      {/* Posts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-4 rounded shadow hover:shadow-md transition"
          >
            <h4 className="text-lg font-semibold mb-2">{post.title}</h4>
            <p className="text-gray-700 mb-2">{post.content}</p>
            <p className="text-sm text-gray-500">✍️ {post.author}</p>
            <p className="text-sm text-gray-400">📅 {post.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}