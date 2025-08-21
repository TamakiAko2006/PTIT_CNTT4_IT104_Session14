import React, { Component } from "react";

export default class Notification extends Component {
  componentDidMount() {
    console.log("Component đã được mount!");
  }

  render() {
    return (
      <div style={{ padding: 20 }}>
        <h2>Notification Component</h2>
        <p>component đã được mount.</p>
      </div>
    );
  }
}
