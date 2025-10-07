import React from 'react';

export default function Landing() {
  return (
    <section className="container">
      <header className="header">
        <div>
          <h1 className="brand-title">Acervo - Fundação Franklin Cascaes</h1>
          <p>Making the collection accessible to community and researchers.</p>
        </div>
      </header>

      <div style={{display: 'flex', gap: 12, marginTop: 24}}>
        <button>Explore Collection</button>
        <button className="secondary">Search Artworks</button>
      </div>
    </section>
  );
}
