import React, { Component } from "react";

interface State {
  userName: string;
}

export default class Exercise01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: "Nguyễn Văn A", 
    };
  }

  render() {
    return (
      <div style={{ padding: 20 }}>
        <h2>Exercise01</h2>
        <p>Xin chào, tôi là: <strong>{this.state.userName}</strong></p>
      </div>
    );
  }
}
