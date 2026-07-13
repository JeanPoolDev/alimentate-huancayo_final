import { useEffect, useState } from 'react';
import AlimentoList from '../components/alimentos/AlimentoList';
import Input from '../components/ui/Input';
import * as alimentoService from '../services/alimentoService';

export default function AlimentosDisponibles() {
  const [alimentos, setAlimentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtros, setFiltros] = useState({ q: '', categoria: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    alimentoService.listarCategorias().then((data) => setCategorias(data.categorias));
  }, []);

  useEffect(() => {
    setLoading(true);
    alimentoService
      .listar({ estado: 'disponible', ...filtros })
      .then((data) => setAlimentos(data.alimentos))
      .finally(() => setLoading(false));
  }, [filtros]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Alimentos disponibles</h1>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Buscar por nombre..."
          value={filtros.q}
          onChange={(e) => setFiltros((f) => ({ ...f, q: e.target.value }))}
          className="sm:w-64"
        />
        <select
          value={filtros.categoria}
          onChange={(e) => setFiltros((f) => ({ ...f, categoria: e.target.value }))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 sm:w-64"
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-center text-sm text-gray-500">Cargando...</p>
      ) : (
        <AlimentoList alimentos={alimentos} />
      )}
    </div>
  );
}
