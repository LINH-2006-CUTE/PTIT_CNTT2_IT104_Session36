import React, { Component } from "react";

interface ProductItemProps {
  name: string;
  price: number;
}

class ProductItem extends Component<ProductItemProps> {
  render() {
    const { name, price } = this.props;
    return (
      <div className="product-item">
        <h3>{name}</h3>
        <p>Giá: {price.toLocaleString()} VND</p>
        <button>Mua ngay</button>
      </div>
    );
  }
}

export default ProductItem;
