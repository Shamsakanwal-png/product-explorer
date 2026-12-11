import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="navbar">
      <Link to="/" className="brand">Product Explorer</Link>
      <Link to="/cart" className="cart-link">
        Cart <span className="badge">{totalItems}</span>
      </Link>
    </nav>
  );
}
