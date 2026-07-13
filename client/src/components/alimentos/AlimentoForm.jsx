import { useEffect, useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import * as alimentoService from '../../services/alimentoService';

const UNIDADES = ['kg', 'unidades', 'litros', 'porciones', 'cajas'];

export default function AlimentoForm({ initialData, onSubmit, submitLabel = 'Guardar' }) {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    nombre: initialData?.nombre || '',
    descripcion: initialData?.descripcion || '',
    categoria_id: initialData?.categoria_id || '',
    cantidad: initialData?.cantidad || '',
    unidad_medida: initialData?.unidad_medida || UNIDADES[0],
    fecha_vencimiento: initialData?.fecha_vencimiento?.slice(0, 10) || '',
    condiciones: initialData?.condiciones || '',
  });
  const [foto, setFoto] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    alimentoService
      .listarCategorias()
      .then((data) => setCategorias(data.categorias))
      .catch(() => setError('No se pudieron cargar las categorías'));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({ ...form, foto });
    } catch (err) {
      setError(err.response?.data?.error || 'Ocurrió un error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-lg flex-col gap-4">
      <Alert type="error">{error}</Alert>

      <Input
        id="nombre"
        name="nombre"
        label="Nombre del alimento"
        value={form.nombre}
        onChange={handleChange}
        required
      />

      <div className="flex flex-col gap-1">
        <label htmlFor="descripcion" className="text-sm font-medium text-gray-700">
          Descripción
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          rows={3}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="categoria_id" className="text-sm font-medium text-gray-700">
          Categoría
        </label>
        <select
          id="categoria_id"
          name="categoria_id"
          value={form.categoria_id}
          onChange={handleChange}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          <option value="">Selecciona una categoría</option>
          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          id="cantidad"
          name="cantidad"
          label="Cantidad"
          type="number"
          step="0.01"
          min="0.01"
          value={form.cantidad}
          onChange={handleChange}
          required
        />
        <div className="flex flex-col gap-1">
          <label htmlFor="unidad_medida" className="text-sm font-medium text-gray-700">
            Unidad
          </label>
          <select
            id="unidad_medida"
            name="unidad_medida"
            value={form.unidad_medida}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          >
            {UNIDADES.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Input
        id="fecha_vencimiento"
        name="fecha_vencimiento"
        label="Fecha de vencimiento"
        type="date"
        value={form.fecha_vencimiento}
        onChange={handleChange}
        required
      />

      <div className="flex flex-col gap-1">
        <label htmlFor="condiciones" className="text-sm font-medium text-gray-700">
          Condiciones de entrega
        </label>
        <textarea
          id="condiciones"
          name="condiciones"
          value={form.condiciones}
          onChange={handleChange}
          rows={2}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="foto" className="text-sm font-medium text-gray-700">
          Foto (JPEG/PNG, máx. 2MB)
        </label>
        <input
          id="foto"
          name="foto"
          type="file"
          accept="image/jpeg,image/png"
          onChange={(e) => setFoto(e.target.files[0])}
          className="text-sm"
        />
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? 'Guardando...' : submitLabel}
      </Button>
    </form>
  );
}
