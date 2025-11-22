import { useNavigate } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate('/user-details');
    onClose();
  };

  const handleEditProfile = () => {
    navigate('/user-details'); // Make sure this route exists
    onClose();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    onClose();
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-lg font-semibold">Profile</h2>
        <button onClick={onClose} className="text-gray-500 text-xl">&times;</button>
      </div>
      <ul className="p-4 space-y-4">
        <li
          onClick={handleViewProfile}
          className="hover:text-blue-600 cursor-pointer"
        >
          View Profile
        </li>
        <li
          onClick={handleEditProfile}
          className="hover:text-blue-600 cursor-pointer"
        >
          Edit Profile
        </li>
        <li
          onClick={handleLogout}
          className="hover:text-red-500 cursor-pointer"
        >
          Logout
        </li>
      </ul>
    </div>
  );
}