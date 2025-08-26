import  { Component } from "react";
import Header from "./Header";
import Category from "./Category";
import ProductList from "./ProductList";

class App extends Component {
  render() {
    return (
      <div className="container">
        <Header />
        <Category />
        <ProductList />
      </div>
    );
  }
}

export default App;
