import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || [
      { id: 1, name: "Laptop", price: 50000, img: "laptop.jpeg" },
      { id: 2, name: "Smartphone", price: 20000, img: "smartphone.jpeg" },
      { id: 3, name: "Headphones", price: 2000, img: "headphones.jpeg" },
    ]
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));
  const addProduct = (product) => {
    const newProduct = { ...product, id: products.length + 1 };
    setProducts([...products, newProduct]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, products, addProduct }}>
      {children}
    </CartContext.Provider>
  );
};
