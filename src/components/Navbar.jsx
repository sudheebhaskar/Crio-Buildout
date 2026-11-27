import React, { useState } from "react";
import Logo from "./Logo";
import Search from "./Search";
import "./Navbar.css";

export default function Navbar({ onSearch, onFeedback }) {
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (value) => {
    onSearch?.(value);
  };

  return (
    <header className="qtify-navbar">
      <Logo />
      <Search
        value={searchValue}
        onChange={setSearchValue}
        onSubmit={handleSearch}
      />
      <FeedbackButton onClick={onFeedback} />
    </header>
  );
}
