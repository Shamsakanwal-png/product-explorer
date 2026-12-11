import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="card-body">
        <span className="tag">{product.category}</span>
        <h3>{product.title}</h3>
        <p className="price">${product.price}</p>
        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline">Details</Link>
          <button className="btn" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
