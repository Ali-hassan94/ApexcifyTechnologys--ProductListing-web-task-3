import React from "react";
import bg from "../../assets/bg0.gif";
import "./Home.css";
import { categories } from "../../categories";
import Product from "../../componenets/product/Product";
import GoogleSheetData from "../../componenets/GoogleSheetData";
import Footer from "../../componenets/Footer/Footer";

// Updated trending products JSON with different products
export const trendingProducts = [
  {
    id: 1,
    title: "Wireless Earbuds",
    price: "$59.99",
    image:
      "https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=800",
  },
  {
    id: 2,
    title: "Gaming Keyboard",
    price: "$129.99",
    image:
      "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?q=80&w=800",
  },
  {
    id: 3,
    title: "Smartphone",
    price: "$699.99",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    price: "$99.99",
    image:
      "https://images.unsplash.com/photo-1580906858445-96c1d167ad5f?q=80&w=800",
  },
  {
    id: 5,
    title: "Laptop Stand",
    price: "$39.99",
    image:
      "https://images.unsplash.com/photo-1587825140708-0d2a4f8a2196?q=80&w=800",
  },
  {
    id: 6,
    title: "Digital Camera",
    price: "$499.99",
    image:
      "https://images.unsplash.com/photo-1508898578281-774ac4893a06?q=80&w=800",
  },
  {
    id: 7,
    title: "Fitness Tracker",
    price: "$89.99",
    image:
      "https://images.unsplash.com/photo-1526403224773-9d2d36ec9aa5?q=80&w=800",
  },
  {
    id: 8,
    title: "Drone",
    price: "$299.99",
    image:
      "https://images.unsplash.com/photo-1508610048659-a06c252f1f41?q=80&w=800",
  },
  {
    id: 9,
    title: "Smartwatch",
    price: "$199.99",
    image:
      "https://images.unsplash.com/photo-1517430816045-df4b7de01c6d?q=80&w=800",
  },
  {
    id: 10,
    title: "VR Headset",
    price: "$399.99",
    image:
      "https://images.unsplash.com/photo-1581093588401-dc45f7fa389c?q=80&w=800",
  },
];

function Home() {
  return (
    <div className="home">
      <div className="hero-bg">
        <img src={bg} alt="background" />
      </div>

      <div className="category-section">
        <div className="category-grid">
          {categories.map(item => (
            <div key={item.id} className="category-card">
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <h1>Trending Product</h1>
      <div className="trending-product">
        {trendingProducts.map(product => (
          <Product
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>

      <div className="googleshet">
        <h1>Home Page</h1>
        <GoogleSheetData />
      </div>
      <Footer />
    </div>
  );
}

export default Home;
