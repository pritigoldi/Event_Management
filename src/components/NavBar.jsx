
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice.js';

export default function NavBar() {
  const { token, user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  return (
    <header className="bg-white border-b sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">Event Me</Link>
        <nav className="hidden md:flex items-center gap-4 text-sm">
          <NavLink className={({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-700'} to="/">Home</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-700'} to="/events">Events</NavLink>
          {user?.role === 'admin' && (
            <NavLink className={({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-700'} to="/admin">Admin</NavLink>
          )}
          {user?.role === 'vendor' && (
            <NavLink className={({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-700'} to="/vendor">Vendor</NavLink>
          )}
          {token && (
            <NavLink className={({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-700'} to="/dashboard">Dashboard</NavLink>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {!token ? (
            <>
              <Link to="/login" className="text-sm text-gray-700">Login</Link>
              <Link to="/register" className="text-sm bg-blue-600 text-white px-3 py-1 rounded">Sign up</Link>
            </>
          ) : (
            <>
              <span className="hidden sm:block text-sm text-gray-600">{user?.email}</span>
              <button onClick={() => dispatch(logout())} className="text-sm bg-gray-200 px-3 py-1 rounded">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
