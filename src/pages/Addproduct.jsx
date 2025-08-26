import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function AddProduct() {
  const { addProduct } = useContext(CartContext);
  const [product, setProduct] = useState({ name: "", price: "", img: "" });

  const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product.name || !product.price || !product.img) return alert("Fill all fields!");
    addProduct({ name: product.name, price: Number(product.price), img: product.img });
    alert("Product added successfully!");
    setProduct({ name: "", price: "", img: "" });
  };

  return (
    <div style={{ maxWidth: 400, margin: "20px auto" }}>
      <h2>Add Your Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Product Name" value={product.name} onChange={handleChange} style={{ width: "100%", padding: 8, margin: "5px 0" }} />
        <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} style={{ width: "100%", padding: 8, margin: "5px 0" }} />
        <input name="img" placeholder="Image URL" value={product.img} onChange={handleChange} style={{ width: "100%", padding: 8, margin: "5px 0" }} />
        <button type="submit" style={{ width: "100%", padding: 10, marginTop: 10, background: "green", color: "#ffffffff", border: "none", borderRadius: 4 }}>Add Product</button>
      </form>
    </div>
  );
}
