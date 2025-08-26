
import React, { Component } from "react";
import ProductItem from "./ProductItem";

class ProductList extends Component {
  render() {
    const products = [
      { name: "iPhone 15", price: 25000000 },
      { name: "MacBook Air", price: 30000000 },
      { name: "Tai nghe AirPods", price: 5000000 },
    ];

    return (
      <main className="product-list">
        <h2>Sản phẩm</h2>
        <div className="product-grid">
          {products.map((item, index) => (
            <ProductItem key={index} name={item.name} price={item.price} />
          ))}
        </div>
      </main>
    );
  }
}

export default ProductList;
