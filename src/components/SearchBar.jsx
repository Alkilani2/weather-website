import React, { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const apiKey = process.env.REACT_APP_API_KEY;

  useEffect(() => {
    if (city.length < 2) {
      setSuggestions([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${apiKey}`,
      )
        .then((res) => res.json())
        .then((data) => setSuggestions(data || []))
        .catch(() => setSuggestions([]));
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [city, apiKey]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setCity(suggestion.name);
    setShowSuggestions(false);
    onSearch(suggestion.name);
  };

  return (
    <div className="suggestions-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Stadt eingeben, z.B. Dortmund..."
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => city.length >= 2 && setShowSuggestions(true)}
        />
        <button type="submit">Suchen</button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((s, index) => (
            <li key={index} onClick={() => handleSuggestionClick(s)}>
              {s.name}
              {s.state ? `, ${s.state}` : ""}, {s.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
