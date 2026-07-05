import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.error("Error loading product:", err);
    }
  };

  if (!product) {
    return <p style={{ padding: "20px" }}>Loading product...</p>;
  }

  return (
    <div style={{ padding: "20px", display: "flex", gap: "30px" }}>

      <img
        src={product.imageUrl}
        alt={product.name}
        style={{
          width: "400px",
          height: "400px",
          objectFit: "contain",
          border: "1px solid #ddd",
          padding: "10px"
        }}
      />

      <div>
        <h1>{product.name}</h1>

        <p style={{ fontSize: "18px" }}>{product.description}</p>

        <h2 style={{ color: "green" }}>₹{product.price}</h2>

        <p><b>Category:</b> {product.category}</p>
        <p><b>Stock:</b> {product.stock}</p>

        <button
          style={{
            background: "#ff9900",
            border: "none",
            padding: "10px 20px",
            cursor: "pointer",
            marginTop: "10px"
          }}
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;