import { Bus, LayoutDashboard, LogOut, Search, Shield } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-transit text-white' : 'text-gray-700 hover:bg-gray-100'}`;

const Layout = () => {
  const { user, isAdmin, logout } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-transit text-white"><Bus size={20} /></span>
            Smart Bus
          </Link>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navClass}><Search size={16} />Search</NavLink>
            {user && <NavLink to="/dashboard" className={navClass}><LayoutDashboard size={16} />Dashboard</NavLink>}
            {isAdmin && <NavLink to="/admin" className={navClass}><Shield size={16} />Admin</NavLink>}
            {user ? (
              <button onClick={logout} className="btn-secondary"><LogOut size={16} />Logout</button>
            ) : (
              <>
                <Link className="btn-secondary" to="/login">Login</Link>
                <Link className="btn-primary" to="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6"><Outlet /></main>
    </div>
  );
};

export default Layout;
