import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    setUser({
      id: localStorage.getItem("userId") || "N/A",
      name: localStorage.getItem("name") || "User",
      email: localStorage.getItem("email") || "Not Available",
      role: localStorage.getItem("role") || "USER",
    });
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div
      style={{
        background: "#f3f3f3",
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "450px",
          background: "white",
          borderRadius: "10px",
          padding: "30px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              background: "#ff9900",
              color: "white",
              fontSize: "35px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: "0 auto 20px",
            }}
          >
          </div>

          <h2>My Profile</h2>
        </div>

        <hr />

        <p>
          <strong>User ID:</strong> {user.id}
        </p>

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Role:</strong> {user.role}
        </p>

        <button
          onClick={logout}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            background: "#ff9900",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;