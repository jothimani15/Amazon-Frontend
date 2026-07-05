import { useEffect, useState } from "react";
import api from "../services/api";
import Loading from "../components/Loading";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    api
      .get(`/api/orders/user/${userId}`)
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f3f3",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>My Orders</h2>

      {orders.length === 0 ? (
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h3>No Orders Found</h3>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "white",
              marginBottom: "20px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Order #{order.id}</h3>

            <p>
              <strong>Status:</strong>{" "}
              <span style={{ color: "green" }}>
                {order.status || "Pending"}
              </span>
            </p>

            <p>
              <strong>Total:</strong> ₹{order.totalAmount}
            </p>

            {order.address && (
              <p>
                <strong>Address:</strong> {order.address}
              </p>
            )}

            {order.paymentMethod && (
              <p>
                <strong>Payment:</strong> {order.paymentMethod}
              </p>
            )}

            <hr />

            {order.items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  marginBottom: "15px",
                }}
              >
                <img
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "contain",
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h4>{item.product.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ₹{item.product.price * item.quantity}
                </strong>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;