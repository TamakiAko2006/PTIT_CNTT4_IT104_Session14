import React, { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface Product {
  productCode: string;
  productName: string;
  price: number;
  quantity: number;
}

interface State {
  product: Product;
}

export default class ProductForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        productCode: "",
        productName: "",
        price: 0,
        quantity: 0,
      },
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      product: {
        ...prevState.product,
        [name]: name === "price" || name === "quantity" ? Number(value) : value,
      },
    }));
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(this.state.product);

    this.setState({
      product: {
        productCode: "",
        productName: "",
        price: 0,
        quantity: 0,
      },
    });
  };

  render() {
    const { product } = this.state;

    return (
      <div
        style={{
          maxWidth: 400,
          margin: "20px auto",
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 10,
        }}
      >
        <h2 style={{ textAlign: "center" }}>Thêm mới sản phẩm</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Mã sản phẩm</label>
            <input
              type="text"
              name="productCode"
              value={product.productCode}
              onChange={this.handleChange}
              required
              style={{ width: "100%", padding: 8, marginBottom: 10 }}
            />
          </div>
          <div>
            <label>Tên sản phẩm</label>
            <input
              type="text"
              name="productName"
              value={product.productName}
              onChange={this.handleChange}
              required
              style={{ width: "100%", padding: 8, marginBottom: 10 }}
            />
          </div>
          <div>
            <label>Giá</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={this.handleChange}
              required
              style={{ width: "100%", padding: 8, marginBottom: 10 }}
            />
          </div>
          <div>
            <label>Số lượng</label>
            <select
              name="quantity"
              value={product.quantity}
              onChange={this.handleChange}
              style={{ width: "100%", padding: 8, marginBottom: 10 }}
            >
              {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: 10,
              background: "blue",
              color: "white",
              border: "none",
              borderRadius: 5,
            }}
          >
            Đăng ký
          </button>
        </form>
      </div>
    );
  }
}
