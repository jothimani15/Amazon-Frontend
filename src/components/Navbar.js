import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const userId = Number(localStorage.getItem("userId"));

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (userId) {
      fetchCartCount();
    }
  }, [userId]);

  const fetchCartCount = async () => {
    try {
      const res = await api.get(`/cart/${userId}`);
      setCartCount(res.data.length);
    } catch (err) {
      console.error("Error fetching cart count:", err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <nav className="navbar">

      <div
        className="navbar-logo"
        onClick={() => navigate("/products")}
      >
        Amazon
      </div>

      <div className="navbar-links">
        <Link to="/products">Products</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/cart">
          Cart 🛒 ({cartCount})
        </Link>
      </div>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </nav>
  );
}

export default Navbar;