import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Checkout.css";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const cartItems = location.state?.cartItems || [];
  const userId = Number(localStorage.getItem("userId"));

  const getTotal = () =>
    cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

  const placeOrder = async () => {
    try {
      if (cartItems.length === 0) {
        alert("No items in cart");
        return;
      }

      await api.post("/api/orders", {
        user: { id: userId },
        items: cartItems.map((item) => ({
          product: { id: item.product.id },
          quantity: item.quantity,
        })),
      });

      await api.delete(`/cart/clear/${userId}`);

      alert("Order placed successfully!");

      navigate("/cart");

    } catch (err) {
      console.error("Checkout error:", err);
      alert("Failed to place order.");
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="checkout-items">
        {cartItems.map((item) => (
          <div className="checkout-item" key={item.id}>
            <span>{item.product.name}</span>
            <span>Qty: {item.quantity}</span>
            <span>₹{item.product.price * item.quantity}</span>
          </div>
        ))}
      </div>

      <h3 className="checkout-total">
        Total: ₹{getTotal()}
      </h3>

      <button className="place-order-btn" onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;