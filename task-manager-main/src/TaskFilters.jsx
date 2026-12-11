
export default function TaskFilters({
  search, setSearch, filter, setFilter, sort, setSort
}) {
  return (
    <div className="filters">
      <input
        placeholder="Тапсырманы іздеу..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">Барлығы</option>
        <option value="active">Орындалмаған</option>
        <option value="done">Орындалған</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="new">Жаңадан</option>
        <option value="old">Ескіден</option>
        <option value="az">А-Я бойынша</option>
      </select>
    </div>
  );
}
