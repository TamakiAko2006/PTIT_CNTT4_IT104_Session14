import React, { Component } from "react";
import ProductForm from "./components/PTIT_CNTT04_IT104_Session14_Bai05/ProductForm";
import Exercise01 from "./components/PTIT_CNTT04_IT104_Session14_Bai01/Exercises01";
import Notification from "./components/PTIT_CNTT04_IT104_Session14_Bai02/Notification";
import RegisterForm from "./components/PTIT_CNTT04_IT104_Session14_Bai07/Register";
import LoginForm from "./components/PTIT_CNTT04_IT104_Session14_Bai08/Login";
import GenderForm from "./components/PTIT_CNTT04_IT104_Session14_Bai06/Gender";



export default class App extends Component {
  render() {
    return (
      <div>
        {/* bai 1 */}
        <Exercise01></Exercise01>
        {/* bai 2 */}
        <Notification></Notification>
        {/* bai 3 */}
        {/* bai 4 */}
        {/* bai 5 */}
        {/* bai 3 */}
        {/* bai 4 */}
        {/* bai 5 */}
        <ProductForm></ProductForm>
        {/* bai 6 */}
        <GenderForm></GenderForm>
        {/* bai 7 */}
        <RegisterForm></RegisterForm>
        {/* bai 8 */}
        <LoginForm></LoginForm>
        {/* bai 9 */}
        {/* bai 10 */}
      </div>
    );
  }
}
