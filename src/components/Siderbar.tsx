// components/Sidebar.tsx
import { Link } from 'react-router-dom';

export const Sidebar = () => (
  <aside className="w-48 h-screen bg-gray-800 text-white p-4 sticky top-0">
    <nav className="flex flex-col gap-4">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </aside>
);

