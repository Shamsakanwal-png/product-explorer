import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="status">
        <p>Your cart is empty.</p>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Your cart</h2>
      {cart.map((item) => (
        <div className="cart-row" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <div className="cart-info">
            <strong>{item.title}</strong>
            <span>${item.price}</span>
          </div>
          <div className="qty">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>
          <span className="line-total">${(item.price * item.quantity).toFixed(2)}</span>
          <button className="btn btn-outline" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <div className="cart-footer">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button className="btn btn-outline" onClick={clearCart}>Clear cart</button>
      </div>
    </div>
  );
}
