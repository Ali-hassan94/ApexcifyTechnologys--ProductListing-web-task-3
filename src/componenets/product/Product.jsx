import React, { useEffect, useState } from "react";
import "./product.css";

function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/products.json") // fake API
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="products-container">
      {products.map(item => (
        <div className="product" key={item.id}>
          <img src={item.img} alt={item.name} />
          <div className="product-details">
            <span className="name">{item.name}</span>
            <span className="price">{item.price}</span>
            <button className="bt">Add +</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Product;
