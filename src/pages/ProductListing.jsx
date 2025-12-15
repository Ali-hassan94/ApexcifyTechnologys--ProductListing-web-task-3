import React, { useState, useEffect } from "react";
import "./ProductListing.css";

const PRODUCTS = [
  {
    id: 1,
    title: "Classic T-Shirt",
    owner: "John Doe",
    price: "$19.99",
    image: "https://picsum.photos/id/101/400/300",
  },
  {
    id: 2,
    title: "Denim Jacket",
    owner: "Jane Smith",
    price: "$59.99",
    image: "https://picsum.photos/id/102/400/300",
  },
  {
    id: 3,
    title: "Running Shoes",
    owner: "Alex Brown",
    price: "$89.99",
    image: "https://picsum.photos/id/103/400/300",
  },
  {
    id: 4,
    title: "Leather Bag",
    owner: "Emily White",
    price: "$129.99",
    image: "https://picsum.photos/id/104/400/300",
  },
  {
    id: 5,
    title: "Sport Watch",
    owner: "John Doe",
    price: "$199.99",
    image: "https://picsum.photos/id/105/400/300",
  },
  {
    id: 6,
    title: "Sunglasses",
    owner: "Jane Smith",
    price: "$79.99",
    image: "https://picsum.photos/id/106/400/300",
  },
  {
    id: 7,
    title: "Backpack",
    owner: "Alex Brown",
    price: "$99.99",
    image: "https://picsum.photos/id/107/400/300",
  },
  {
    id: 8,
    title: "Hat",
    owner: "Emily White",
    price: "$29.99",
    image: "https://picsum.photos/id/108/400/300",
  },
  {
    id: 9,
    title: "Belt",
    owner: "John Doe",
    price: "$15.99",
    image: "https://picsum.photos/id/109/400/300",
  },
  {
    id: 10,
    title: "Sneakers",
    owner: "Jane Smith",
    price: "$120.00",
    image: "https://picsum.photos/id/110/400/300",
  },
];

export default function ProductListing() {
  const [filterOwner, setFilterOwner] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState(PRODUCTS);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 4;

  useEffect(() => {
    if (filterOwner === "all") {
      setFilteredProducts(PRODUCTS);
      setCurrentPage(1);
    } else {
      const filtered = PRODUCTS.filter(p => p.owner === filterOwner);
      setFilteredProducts(filtered);
      setCurrentPage(1);
    }
  }, [filterOwner]);

  // Pagination calculations
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const nextPage = () => {
    setCurrentPage(prev => (prev < totalPages ? prev + 1 : prev));
  };

  const prevPage = () => {
    setCurrentPage(prev => (prev > 1 ? prev - 1 : prev));
  };

  const owners = ["all", ...new Set(PRODUCTS.map(p => p.owner))];

  return (
    <div className="product-listing-container">
      <h2>Product Listing</h2>
      <div className="filter-section">
        <label>Filter by Owner: </label>
        <select
          value={filterOwner}
          onChange={e => setFilterOwner(e.target.value)}
        >
          {owners.map(owner => (
            <option key={owner} value={owner}>
              {owner}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {currentProducts.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>Owner: {product.owner}</p>
            <p>Price: {product.price}</p>
          </div>
        ))}
      </div>

      <div className="pagination-buttons">
        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous Page
        </button>
        <span>
          {" "}
          Page {currentPage} of {totalPages}{" "}
        </span>
        <button onClick={nextPage} disabled={currentPage === totalPages}>
          Next Page
        </button>
      </div>
    </div>
  );
}
