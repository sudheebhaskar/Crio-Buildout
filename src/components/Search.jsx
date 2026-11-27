import React from "react";
import "./Search.css";

export default function Search({
  value,
  onChange,
  onSubmit,
  placeholder = "Search a album of your choice",
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form className="qtify-search" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label="Search albums"
      />
      <button type="submit" aria-label="Submit search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.5 15.5 5 5" />
        </svg>
      </button>
    </form>
  );
}
