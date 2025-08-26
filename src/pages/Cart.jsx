import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ maxWidth: 1000, margin: "30px auto", padding: "25px" }}>
      <h2 style={{ marginBottom: "20px" }}>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "2px solid #7b839dff",
                borderRadius: 8,
                padding: 10,
                marginBottom: 5,
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <img
                  src={item.img}
                  alt={item.name}
                  style={{ width: 60, height: 60, objectFit: "cover", marginRight: 10 }}
                />
                <div>
                  <p style={{ margin: 0, fontWeight: "bold" }}>{item.name}</p>
                  <p style={{ margin: 0 }}>₹{item.price}</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  padding: "5px 10px",
                  background: "red",
                  color: "#fff",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <button
            onClick={() => navigate("/checkout")}
            style={{
              padding: "10px 20px",
              background: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: 5,
              cursor: "pointer",
              marginTop: 10,
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}
