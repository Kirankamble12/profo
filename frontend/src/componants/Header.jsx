import { FaUserCircle } from 'react-icons/fa';

export default function Header({ onProfileClick }) {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white shadow">
      <h1 className="text-2xl font-bold">Profo</h1>
      <div className="cursor-pointer" onClick={onProfileClick}>
        <FaUserCircle className="w-10 h-10 text-white hover:text-gray-300" />
      </div>
    </header>
  );
}