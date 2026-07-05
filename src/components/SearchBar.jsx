import { useState } from "react";

function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button onClick={() => onSearch(keyword)}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;