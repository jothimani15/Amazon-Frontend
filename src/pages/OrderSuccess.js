import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "10px",
          textAlign: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          width: "500px",
        }}
      >
        <div
          style={{
            fontSize: "70px",
            color: "green",
            marginBottom: "20px",
          }}
        >
        </div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with us.
        </p>

        <p>
          Your order has been placed successfully.
        </p>

        <button
          onClick={() => navigate("/orders")}
          style={{
            marginTop: "25px",
            padding: "12px 25px",
            background: "#FFD814",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          View My Orders
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;