import api from "../services/api";
import { useNavigate } from "react-router-dom";

function ProductCard({ product, addToCart }) {

  const userId = Number(localStorage.getItem("userId"));
  const navigate = useNavigate();

  const addToWishlist = async () => {
    try {
      await api.post(
        `/wishlist/add?userId=${userId}&productId=${product.id}`
      );

      alert("Added to Wishlist");
    } catch (err) {
      console.error(err);
      alert("Failed to add to Wishlist");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        background: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
        transition: "0.3s",
        cursor: "pointer"
      }}
    >

      <img
        src={product.imageUrl}
        alt={product.name}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "contain",
          marginBottom: "10px"
        }}
      />

      <h3
        onClick={() => navigate(`/product/${product.id}`)}
        style={{
          cursor: "pointer",
          color: "#007185"
        }}
      >
        {product.name}
      </h3>

      <p>{product.description}</p>

      <p><b>₹{product.price}</b></p>

      <button
        onClick={() => addToCart(product.id)}
        style={{
          width: "100%",
          marginBottom: "10px",
          background: "#2f2f2f",
          color: "white",
          border: "none",
          padding: "10px",
          cursor: "pointer",
          borderRadius: "5px"
        }}
      >
        Add to Cart
      </button>

      <button
        onClick={addToWishlist}
        style={{
          width: "100%",
          background: "#808080",
          color: "white",
          border: "none",
          padding: "10px",
          cursor: "pointer",
          borderRadius: "5px"
        }}
      >
        Add to Wishlist
      </button>

    </div>
  );
}

export default ProductCard;