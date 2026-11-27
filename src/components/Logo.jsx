import React from "react";
import logo from "../../assets/qtify-logo.svg";
import "./Logo.css";

export default function Logo() {
  return (
    <a className="qtify-logo" href="/" aria-label="QTify home">
      <img src={logo} alt="QTify" />
    </a>
  );
}
