import React, { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface State {
  email: string;
  password: string;
  message: string;
}

interface User {
  name: string;
  email: string;
  password: string;
  address: string;
}

export default class LoginForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { email, password } = this.state;
    if (!email || !password) {
      this.setState({ message: "Email và Mật khẩu không được để trống" });
      return;
    }

    const storedUsers = localStorage.getItem("users");
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (foundUser) {
      this.setState({ message: "Đăng nhập thành công" });
    } else {
      this.setState({ message: "Đăng nhập thất bại" });
    }
  };

  render() {
    const { email, password, message } = this.state;

    return (
      <div style={{ maxWidth: 400, margin: "20px auto", padding: 20, border: "1px solid #ddd", borderRadius: 10 }}>
        <h2>Đăng nhập tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handleChange}
              style={{ width: "100%", padding: 8 }}
            />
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
            Đăng nhập
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: 15,
              color: message.includes("thành công") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
      </div>
    );
  }
}
