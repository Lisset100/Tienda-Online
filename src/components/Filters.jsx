export default function Filters({ categories, category, setCategory, search, setSearch }) {
  return (
    <div className="flex flex-col md:flex-row gap-2 mb-4 items-center">
      <select
        className="border p-2 rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Todas</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar producto..."
        className="border p-2 rounded w-full md:w-1/2"
      />
    </div>
  );
}