import React, { Component } from "react";

class Header extends Component {
  render() {
    return (
      <header className="header">
        <h1>Category Manager</h1>
        <input type="text" placeholder="Tìm kiếm..." />
        <button>Tìm</button>
      </header>
    );
  }
}

export default Header;
