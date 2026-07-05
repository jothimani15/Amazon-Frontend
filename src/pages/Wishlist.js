import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const userId = Number(localStorage.getItem("userId"));
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      fetchWishlist();
    }
  }, [userId]);

  const fetchWishlist = async () => {
    try {
      const res = await api.get(`/wishlist/${userId}`);
      setWishlist(res.data);
    } catch (err) {
      console.error("Wishlist error:", err);
    }
  };

  const removeFromWishlist = async (id) => {
    try {
      await api.delete(`/wishlist/${id}`);
      setWishlist((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px"
          }}
        >
          {wishlist.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px"
              }}
            >
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "contain"
                }}
              />

              <h3>{item.product.name}</h3>
              <p>₹{item.product.price}</p>

              <button
                onClick={() => navigate(`/product/${item.product.id}`)}
                style={{
                  background: "#007185",
                  color: "white",
                  padding: "8px",
                  border: "none",
                  width: "100%",
                  marginBottom: "10px"
                }}
              >
                View Product
              </button>

              <button
                onClick={() => removeFromWishlist(item.id)}
                style={{
                  background: "red",
                  color: "white",
                  padding: "8px",
                  border: "none",
                  width: "100%"
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;