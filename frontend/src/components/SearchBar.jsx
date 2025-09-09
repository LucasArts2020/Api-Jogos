import { useState } from "react";

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSearchClick = () => {
    if (inputValue.trim()) {
      onSearch(inputValue);
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Pesquisar por nome..."
        value={inputValue}
        onChange={handleInputChange}
      />
      <button className="search-button" onClick={handleSearchClick}>
        Buscar
      </button>
    </div>
  );
}

export default SearchBar;
