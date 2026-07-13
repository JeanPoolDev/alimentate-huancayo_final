import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { useFetch } from '../../hooks/useFetch';
import * as userService from '../../services/userService';

export default function Usuarios() {
  const { data, loading, reload } = useFetch(() => userService.listarUsuarios(), []);

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar este usuario?')) return;
    await userService.eliminarUsuario(id);
    reload();
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Usuarios</h1>

        {loading ? (
          <p className="text-center text-sm text-gray-500">Cargando...</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Rol</th>
                  <th className="px-4 py-3">Organización</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {data?.usuarios?.map((u) => (
                  <tr key={u.id} className="border-t">
                    <td className="px-4 py-3">{u.name}</td>
                    <td className="px-4 py-3">{u.email}</td>
                    <td className="px-4 py-3">
                      <Badge estado={u.role} />
                    </td>
                    <td className="px-4 py-3">{u.organizacion || '—'}</td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="danger" onClick={() => handleEliminar(u.id)}>
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
