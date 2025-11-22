import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function UserDetails() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:4000/api/user-details', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(res.data);
        setFormData({
          name: res.data.name,
          email: res.data.email,
          password: '',
          confirmPassword: '',
        });
        toast.success('User data loaded successfully');
      } catch (err) {
        console.error(err);
        setError('Failed to load user data');
        toast.error('Unable to fetch user details');
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      confirmPassword: '',
    });
  };

  const handleEditToggle = () => {
    setEditMode(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(
        'http://localhost:4000/api/user-details',
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setUser(res.data);
      setEditMode(false);
      toast.success('User details updated successfully');
    } catch (err) {
      console.error(err);
      setError('Failed to update user details');
      toast.error('Update failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">User Details</h2>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        {!editMode && user ? (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-1">Name</label>
              <p className="border p-2 rounded bg-gray-50">{user.name}</p>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-1">Email ID</label>
              <p className="border p-2 rounded bg-gray-50">{user.email}</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={handleEditToggle}
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => navigate(-1)}
                className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
              >
                Back
              </button>
            </div>
          </>
        ) : (
          <form className="space-y-4" onSubmit={handleSave}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full p-2 border rounded"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              className="w-full p-2 border rounded"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="New Password (optional)"
              className="w-full p-2 border rounded"
              value={formData.password}
              onChange={handleChange}
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="w-full p-2 border rounded"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="w-full bg-gray-400 text-white py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}