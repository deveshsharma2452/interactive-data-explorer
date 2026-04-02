function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
        Search Products
      </label>
      <input
        id="search"
        type="text"
        placeholder="Search by product title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
      />
    </div>
  );
}

export default SearchBar;