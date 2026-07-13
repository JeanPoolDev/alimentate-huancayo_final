import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const itemClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-brand-100 text-brand-800' : 'text-gray-600 hover:bg-gray-100'
  }`;

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-full shrink-0 space-y-1 rounded-xl border bg-white p-3 md:w-56">
      <NavLink to="/dashboard" className={itemClass} end>
        Resumen
      </NavLink>
      {(user?.role === 'donante' || user?.role === 'admin') && (
        <>
          <NavLink to="/mis-alimentos" className={itemClass}>
            Mis alimentos
          </NavLink>
          <NavLink to="/solicitudes-recibidas" className={itemClass}>
            Solicitudes recibidas
          </NavLink>
        </>
      )}
      {user?.role === 'receptor' && (
        <NavLink to="/mis-solicitudes" className={itemClass}>
          Mis solicitudes
        </NavLink>
      )}
      <NavLink to="/perfil" className={itemClass}>
        Perfil
      </NavLink>
      {user?.role === 'admin' && (
        <>
          <NavLink to="/admin/dashboard" className={itemClass}>
            Panel admin
          </NavLink>
          <NavLink to="/admin/usuarios" className={itemClass}>
            Usuarios
          </NavLink>
          <NavLink to="/admin/reportes" className={itemClass}>
            Reportes
          </NavLink>
        </>
      )}
    </aside>
  );
}
