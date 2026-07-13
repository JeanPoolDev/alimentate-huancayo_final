import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { useAuth } from '../hooks/useAuth';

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

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'donante',
    telefono: '',
    direccion: '',
    organizacion: '',
    tipo_organizacion: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'No se pudo completar el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col justify-center px-4 py-12">
      <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">Crear cuenta</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Alert type="error">{error}</Alert>

        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">Quiero registrarme como</span>
          <div className="flex gap-3">
            {['donante', 'receptor'].map((r) => (
              <label
                key={r}
                className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm capitalize ${
                  form.role === r ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={form.role === r}
                  onChange={handleChange}
                  className="sr-only"
                />
                {r}
              </label>
            ))}
          </div>
        </div>

        <Input id="name" name="name" label="Nombre completo" value={form.name} onChange={handleChange} required />
        <Input id="email" name="email" type="email" label="Email" value={form.email} onChange={handleChange} required />
        <Input
          id="password"
          name="password"
          type="password"
          label="Contraseña"
          value={form.password}
          onChange={handleChange}
          minLength={6}
          required
        />
        <Input id="telefono" name="telefono" label="Teléfono (opcional)" value={form.telefono} onChange={handleChange} />
        <Input id="direccion" name="direccion" label="Dirección (opcional)" value={form.direccion} onChange={handleChange} />
        <Input
          id="organizacion"
          name="organizacion"
          label="Nombre del negocio u organización (opcional)"
          value={form.organizacion}
          onChange={handleChange}
        />

        <div className="flex flex-col gap-1">
          <label htmlFor="tipo_organizacion" className="text-sm font-medium text-gray-700">
            Tipo de organización (opcional)
          </label>
          <select
            id="tipo_organizacion"
            name="tipo_organizacion"
            value={form.tipo_organizacion}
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
          {loading ? 'Creando cuenta...' : 'Crear cuenta'}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-500">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="font-medium text-brand-700 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
