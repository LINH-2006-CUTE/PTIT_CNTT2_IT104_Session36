import React, { Component } from "react";

interface State {
  name: string;
  email: string;
  age: number;
  error: string;
  submitted: boolean;
}

export default class Bai5 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: 0,
      error: "",
      submitted: false,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    if (name === "name") {
      this.setState({ name: value });
    } else if (name === "email") {
      this.setState({ email: value });
    } else if (name === "age") {
      this.setState({age: Number(value) }); 
    }
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const { email, age } = this.state;
    if (!email.includes("@")) {
      this.setState({ error: "Email không hợp lệ", submitted: false });
      return;
    }
    if (age < 0) {
      this.setState({ error: "Tuổi không được âm", submitted: false });
      return;
    }
    this.setState({ error: "", submitted: true });
  };

  handleDelete = () => {
    this.setState({
      name: "",
      email: "",
      age: 0,
      error: "",
      submitted: false,
    });
  };

  render() {
    const { name,email,age,error,submitted}=this.state;

    return (
      <div>
        <h2>Đăng ký người dùng</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Họ tên: </label>
            <input
              type="text"
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Email: </label>
            <input
              type="text"
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Tuổi: </label>
            <input
              type="number"
              onChange={this.handleChange}
            />
          </div>

          {error +<p style={{ color:"red" }}>{error}</p>}

          <button type="submit">Đăng ký</button>
          <button type="button" onClick={this.handleDelete}>
            Xóa tất cả
          </button>
        </form>

        {submitted && (
          <div>
            <h3>Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
