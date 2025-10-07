import React from 'react';

export default function ExploreGrid({ items = [], listMode = false }) {
  if (!items.length) return <div className="container">No items to display.</div>;

  if (listMode) {
    return (
      <div className="container">
        {items.map((it) => (
          <div className="item" key={it.id} style={{display: 'flex', gap: 12, alignItems: 'center'}}>
            <img src={it.image} alt={it.title} style={{width: 120, height: 90}}/>
            <div>
              <strong>{it.title}</strong><br/>
              <small>{it.author} — {it.year}</small>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="container grid">
      {items.map((it) => (
        <div className="item" key={it.id}>
          <img src={it.image} alt={it.title} />
          <p><strong>{it.title}</strong></p>
          <p><small>{it.author}</small></p>
        </div>
      ))}
    </div>
  );
}
