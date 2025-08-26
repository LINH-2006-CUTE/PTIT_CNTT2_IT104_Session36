import React, { Component } from "react";

class Category extends Component {
  render() {
    return (
      <aside className="category">
        <h2>Danh mục</h2>
        <ul>
          <li>Điện thoại</li>
          <li>Laptop</li>
          <li>Phụ kiện</li>
        </ul>
      </aside>
    );
  }
}

export default Category;
