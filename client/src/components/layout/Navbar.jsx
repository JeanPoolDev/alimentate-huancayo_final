import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-brand-100 text-brand-800' : 'text-gray-600 hover:bg-gray-100'
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-brand-700">
          🥗 AliménTate Huancayo
        </Link>

        <button
          className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/alimentos-disponibles" className={linkClass}>
            Alimentos
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin/dashboard" className={linkClass}>
              Admin
            </NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/perfil" className={linkClass}>
                {user.name}
              </NavLink>
              <Button variant="secondary" onClick={handleLogout}>
                Salir
              </Button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Ingresar
              </NavLink>
              <Link to="/register">
                <Button>Registrarse</Button>
              </Link>
            </>
          )}
        </div>
      </div>

      {open && (
        <div className="space-y-1 border-t bg-white px-4 py-3 md:hidden">
          <NavLink to="/alimentos-disponibles" className={linkClass} onClick={() => setOpen(false)}>
            Alimentos
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
              Dashboard
            </NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin/dashboard" className={linkClass} onClick={() => setOpen(false)}>
              Admin
            </NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/perfil" className={linkClass} onClick={() => setOpen(false)}>
                Perfil
              </NavLink>
              <button
                onClick={handleLogout}
                className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>
                Ingresar
              </NavLink>
              <NavLink to="/register" className={linkClass} onClick={() => setOpen(false)}>
                Registrarse
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
