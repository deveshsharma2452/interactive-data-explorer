import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import ItemGrid from "./components/ItemGrid";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("https://dummyjson.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch items. Please try again.");
      }

      const data = await response.json();
      setItems(data.products || []);
    } catch (err) {
      setError(err.message || "Something went wrong while fetching data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Interactive Data Explorer
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Browse and search products from a public API with a clean,
            responsive, component-based interface.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {loading && <Loading />}

        {!loading && error && (
          <ErrorMessage message={error} onRetry={fetchItems} />
        )}

        {!loading && !error && <ItemGrid items={filteredItems} />}
      </main>
    </div>
  );
}

export default App;