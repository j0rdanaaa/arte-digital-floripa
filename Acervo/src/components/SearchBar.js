import React, { useState } from 'react';

export default function SearchBar({ onSearch, placeholder = 'Search artworks...' }) {
  const [query, setQuery] = useState('');

  const submit = (e) => {
    e && e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form className="search-bar" onSubmit={submit}>
      <input
        type="text" 
        placeholder={placeholder} 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
        aria-label="search-input"
      />
      <button type="submit">Search</button>
    </form>
  );
}
