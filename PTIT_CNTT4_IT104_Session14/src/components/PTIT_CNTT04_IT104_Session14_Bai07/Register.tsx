import React, { Component, createRef } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface User {
  name: string;
  email: string;
  password: string;
  address: string;
}

interface State {
  form: User;
  message: string;
}

export default class RegisterForm extends Component<object, State> {
  nameInputRef = createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      form: {
        name: "",
        email: "",
        password: "",
        address: "",
      },
      message: "",
    };
  }

  componentDidMount() {
    this.nameInputRef.current?.focus();
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      form: {
        ...prev.form,
        [name]: value,
      },
    }));
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, password, address } = this.state.form;

    if (!name || !email || !password) {
      this.setState({ message: "Tên, Email và Mật khẩu không được để trống" });
      return;
    }

    const storedUsers = localStorage.getItem("users");
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

    if (users.some((u) => u.email === email)) {
      this.setState({ message: "Email đã tồn tại, vui lòng dùng email khác" });
      return;
    }

    const newUser: User = { name, email, password, address };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    this.setState({
      form: { name: "", email: "", password: "", address: "" },
      message: "Đăng ký tài khoản thành công",
    });

    this.nameInputRef.current?.focus();
  };

  render() {
    const { form, message } = this.state;

    return (
      <div style={{ maxWidth: 400, margin: "20px auto", padding: 20, border: "1px solid #ddd", borderRadius: 10 }}>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Tên sinh viên</label>
            <input
              ref={this.nameInputRef}
              type="text"
              name="name"
              value={form.name}
              onChange={this.handleChange}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={this.handleChange}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={this.handleChange}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Địa chỉ</label>
            <input
              type="text"
              name="address"
              value={form.address}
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
            Đăng ký
          </button>
        </form>

        {message && (
          <p style={{ marginTop: 15, color: message.includes("thành công") ? "green" : "red" }}>
            {message}
          </p>
        )}
      </div>
    );
  }
}
