import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import ResultsList from '../components/ResultsList';
import { artworks } from '../mockData';

export default function Search() {
  const [results, setResults] = useState([]);

  const handleSearch = (query) => {
    if (!query) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = artworks.filter(a => 
      a.title.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      (a.description && a.description.toLowerCase().includes(q))
    );
    setResults(filtered);
  };

  return (
    <section className="container">
      <h2>Search</h2>
      <SearchBar onSearch={handleSearch} />
      <ResultsList items={results} />
    </section>
  );
}
