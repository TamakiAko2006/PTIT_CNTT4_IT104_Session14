import React, { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface State {
  gender: string;
  submittedGender: string | null;
}

export default class GenderForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "",
      submittedGender: null,
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedGender: this.state.gender });
  };

  render() {
    const { gender, submittedGender } = this.state;

    return (
      <div style={{ maxWidth: 400, margin: "20px auto", padding: 20, border: "1px solid #ddd", borderRadius: 10 }}>
        <h2>Chọn giới tính</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nam"
                checked={gender === "Nam"}
                onChange={this.handleChange}
              />
              Nam
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nữ"
                checked={gender === "Nữ"}
                onChange={this.handleChange}
              />
              Nữ
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Khác"
                checked={gender === "Khác"}
                onChange={this.handleChange}
              />
              Khác
            </label>
          </div>
          <button
            type="submit"
            style={{
              marginTop: 10,
              padding: 8,
              background: "blue",
              color: "white",
              border: "none",
              borderRadius: 5,
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </form>

        {submittedGender && (
          <p style={{ marginTop: 20 }}>
            Giới tính được chọn: <strong>{submittedGender}</strong>
          </p>
        )}
      </div>
    );
  }
}
