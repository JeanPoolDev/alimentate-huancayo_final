import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { useAuth } from '../hooks/useAuth';
import * as userService from '../services/userService';

const TIPOS_ORG = [
  'mercado',
  'restaurante',
  'supermercado',
  'panaderia',
  'comedor_popular',
  'albergue',
  'ong',
  'otro',
];

export default function Perfil() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    telefono: user?.telefono || '',
    direccion: user?.direccion || '',
    organizacion: user?.organizacion || '',
    tipo_organizacion: user?.tipo_organizacion || '',
  });
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFeedback('');
    setLoading(true);
    try {
      const { usuario } = await userService.actualizarPerfil(form);
      setUser(usuario);
      localStorage.setItem('user', JSON.stringify(usuario));
      setFeedback('Perfil actualizado correctamente');
    } catch (err) {
      setError(err.response?.data?.error || 'No se pudo actualizar el perfil');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="max-w-lg flex-1 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Mi perfil</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border bg-white p-6 shadow-sm">
          <Alert type="success">{feedback}</Alert>
          <Alert type="error">{error}</Alert>

          <Input label="Nombre" value={user?.email} disabled className="bg-gray-100" id="email-display" />
          <Input id="name" name="name" label="Nombre" value={form.name} onChange={handleChange} required />
          <Input id="telefono" name="telefono" label="Teléfono" value={form.telefono} onChange={handleChange} />
          <Input id="direccion" name="direccion" label="Dirección" value={form.direccion} onChange={handleChange} />
          <Input
            id="organizacion"
            name="organizacion"
            label="Organización"
            value={form.organizacion}
            onChange={handleChange}
          />

          <div className="flex flex-col gap-1">
            <label htmlFor="tipo_organizacion" className="text-sm font-medium text-gray-700">
              Tipo de organización
            </label>
            <select
              id="tipo_organizacion"
              name="tipo_organizacion"
              value={form.tipo_organizacion || ''}
              onChange={handleChange}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="">Selecciona una opción</option>
              {TIPOS_ORG.map((t) => (
                <option key={t} value={t}>
                  {t.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar cambios'}
          </Button>
        </form>
      </div>
    </div>
  );
}
