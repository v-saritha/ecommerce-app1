import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  return (
    <nav style={{ padding: 15, background: "black", color: "#fff" }}>
      {!token && <Link to="/auth" style={{ margin: 10, color: "#fff" }}>Login / Register</Link>}
      {token && <button onClick={handleLogout} style={{ margin: 10, background: "red", color: "#fff", padding: "5px 10px", border: "none", borderRadius: 4, cursor: "pointer" }}>Logout</button>}
      <Link to="/" style={{ margin: 10, color: "#fff" }}>Home</Link>
      <Link to="/cart" style={{ margin: 10, color: "#fff" }}>Cart ({cart.length})</Link>
      <Link to="/checkout" style={{ margin: 10, color: "#fff" }}>Checkout</Link>
      <Link to="/addproduct" style={{ margin: 10, color: "#fff" }}>Add Product</Link>
    </nav>
  );
}
