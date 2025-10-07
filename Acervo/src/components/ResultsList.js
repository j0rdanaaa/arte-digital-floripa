import React from 'react';

export default function ResultsList({ items = [] }) {
  if (!items.length) return <div className="results-list container"><p>No results found.</p></div>;

  return (
    <div className="results-list container">
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <strong>{it.title}</strong> — <em>{it.author}</em> ({it.year}) <br />
            <small>{it.type}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
