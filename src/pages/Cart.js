import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const userId = Number(localStorage.getItem("userId"));
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      const res = await api.get(`/cart/${userId}`);
      setCartItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/${id}`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const increaseQty = async (item) => {
    try {
      await api.post(
        `/cart/add?userId=${userId}&productId=${item.product.id}&quantity=1`
      );
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const decreaseQty = async (item) => {
    try {
      if (item.quantity === 1) {
        await removeItem(item.id);
        return;
      }

      await api.delete(`/cart/${item.id}`);
      await api.post(
        `/cart/add?userId=${userId}&productId=${item.product.id}&quantity=${item.quantity - 1}`
      );

      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const getTotal = () =>
    cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

  const goToCheckout = () => {
    navigate("/checkout", {
      state: { cartItems },
    });
  };

  return (
    <div className="card cart-item" style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                border: "1px solid #ddd",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <img
                src={item.product.imageUrl}
                style={{ width: "80px", height: "80px", objectFit: "contain" }}
              />

              <div style={{ flex: 1 }}>
                <h3>{item.product.name}</h3>
                <p>₹{item.product.price}</p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => decreaseQty(item)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item)}>+</button>
              </div>

              <button onClick={() => removeItem(item.id)}>Remove</button>
            </div>
          ))}

          <h3>Total: ₹{getTotal()}</h3>

          <button
            onClick={goToCheckout}
            style={{
              background: "green",
              color: "white",
              padding: "10px 20px",
              border: "none",
            }}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;