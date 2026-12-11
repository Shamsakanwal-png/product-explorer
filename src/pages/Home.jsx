import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import useDebounce from "../hooks/useDebounce.js";

const API_URL = "https://dummyjson.com/products?limit=0"; // limit=0 -> all products

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0); // changing this re-runs the fetch

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const debouncedSearch = useDebounce(search, 500); // updates 500ms after typing stops

  // Fetch products once (and again if the user clicks "Try again")
  useEffect(() => {
    let cancelled = false;
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        const data = await res.json();
        if (!cancelled) setProducts(data.products);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchProducts();
    return () => { cancelled = true; };
  }, [reloadKey]);

  // Unique category list built from the products
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Filter by category AND debounced search text
  const filtered = products.filter((p) => {
    const matchesCategory = category === "all" || p.category === category;
    const matchesSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />}
      {!loading && !error && filtered.length === 0 && <p className="status">No products found.</p>}

      <div className="grid">
        {!loading && !error && filtered.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
