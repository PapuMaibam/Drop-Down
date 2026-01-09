import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    filter: "all",
    products: ["Phone", "Laptop", "Tablet", "TV"]
  };

  handleChange = (e) => {
    this.setState({ filter: e.target.value });
  };

  getFilteredProducts() {
    const { products, filter } = this.state;

    if (filter === "t") {
      return products.filter((item) =>
        item.toLowerCase().startsWith("t")
      );
    }

    return products;
  }

  render() {
    const filtered = this.getFilteredProducts();

    return (
      <div className="dropdown-app">
        <h2>Dropdown Filter</h2>

        <select onChange={this.handleChange}>
          <option value="all">All</option>
          <option value="t">Starts with "T"</option>
        </select>

        <ul>
          {filtered.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;
