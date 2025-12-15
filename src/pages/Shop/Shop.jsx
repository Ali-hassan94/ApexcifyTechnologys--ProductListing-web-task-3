import React, { useEffect, useState } from "react";
import "./Shop.css";

// Demo products (17 items, real-life pattern: id, title, price, image)
const PRODUCTS = [
  {
    id: 1,
    title: "Classic T-Shirt",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1520975922215-cf7d4b8e06c4?q=80&w=800",
  },
  {
    id: 2,
    title: "Denim Jacket",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1520974735194-6cddf2670a39?q=80&w=800",
  },
  {
    id: 3,
    title: "Running Shoes",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1528701800489-20be3caa66d5?q=80&w=800",
  },
  {
    id: 4,
    title: "Leather Bag",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800",
  },
  {
    id: 5,
    title: "Sport Watch",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800",
  },
  {
    id: 6,
    title: "Sunglasses",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800",
  },
  {
    id: 7,
    title: "Casual Shirt",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1520974735194-6cddf2670a39?q=80&w=800",
  },
  {
    id: 8,
    title: "Jeans Pants",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800",
  },
  {
    id: 9,
    title: "Formal Shoes",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800",
  },
  {
    id: 10,
    title: "Hat Cap",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800",
  },
  {
    id: 11,
    title: "Backpack",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=800",
  },
  {
    id: 12,
    title: "Sneakers",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800",
  },
  {
    id: 13,
    title: "Wristband",
    price: 15.99,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800",
  },
  {
    id: 14,
    title: "Hoodie",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800",
  },
  {
    id: 15,
    title: "Watch Strap",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800",
  },
  {
    id: 16,
    title: "Beanie",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800",
  },
  {
    id: 17,
    title: "Leather Belt",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800",
  },
];

export default function Shop() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = product => {
    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) {
        return prev.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    setCart(prev =>
      prev.map(i => (i.id === id ? { ...i, qty } : i)).filter(i => i.qty > 0)
    );
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2);

  return (
    <div className="shop">
      <div className="hd">
        <h2>Shop Now Anything</h2>
        <p style={{ fontSize: 14 }}>
          17 Products • Add to cart • Persistent cart
        </p>
      </div>

      <div className="p">
        {PRODUCTS.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">${product.price}</p>
            <button onClick={() => addToCart(product)}>Buy</button>
          </div>
        ))}
      </div>

      {/* CART */}
      <div className="cart">
        <h3>Your Cart</h3>
        {cart.length === 0 && <p>No items yet.</p>}
        {cart.map(item => (
          <div className="cart-row" key={item.id}>
            <span>{item.title}</span>
            <div className="qty">
              <button onClick={() => updateQty(item.id, item.qty - 1)}>
                -
              </button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>
                +
              </button>
            </div>
            <strong>${(item.price * item.qty).toFixed(2)}</strong>
          </div>
        ))}
        <hr />
        <h4>Total: ${total}</h4>
        <button className="checkout">Checkout (Demo)</button>
      </div>
    </div>
  );
}
