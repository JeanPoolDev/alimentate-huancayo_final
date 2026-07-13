import AlimentoCard from './AlimentoCard';

export default function AlimentoList({ alimentos, emptyMessage = 'No hay alimentos para mostrar.' }) {
  if (!alimentos || alimentos.length === 0) {
    return <p className="py-8 text-center text-sm text-gray-500">{emptyMessage}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {alimentos.map((alimento) => (
        <AlimentoCard key={alimento.id} alimento={alimento} />
      ))}
    </div>
  );
}
