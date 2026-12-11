import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function ProductDetail() {
  const { id } = useParams(); // reads :id from the URL /product/:id
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchProduct() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchProduct();
    return () => { cancelled = true; };
  }, [id]); // runs again whenever the id in the URL changes

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="detail">
      <Link to="/" className="back">&larr; Back to products</Link>
      <div className="detail-grid">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <span className="tag">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="price">${product.price}</p>
          <p>{product.description}</p>
          <p>Brand: {product.brand || "N/A"} | Rating: {product.rating} | Stock: {product.stock}</p>
          <button className="btn" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
