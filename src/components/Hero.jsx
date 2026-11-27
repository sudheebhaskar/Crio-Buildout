import React from "react";
import headphones from "../../assets/headphones.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="qtify-hero" aria-label="About QTify">
      <div className="qtify-hero__copy">
        <h1>
          100 Thousand Songs, ad-free
          <br />
          Over thousands podcast episodes
        </h1>
      </div>
      <img
        className="qtify-hero__image"
        src={headphones}
        alt="Green headphones"
      />
    </section>
  );
}
