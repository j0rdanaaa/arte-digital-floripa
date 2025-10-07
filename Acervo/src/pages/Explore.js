import React, { useState } from 'react';
import ExploreGrid from '../components/ExploreGrid';
import { artworks } from '../mockData';

export default function Explore() {
  const [listMode, setListMode] = useState(false);

  return (
    <section className="container">
      <h2>Explore Collection</h2>
      <button onClick={() => setListMode(!listMode)}>Toggle view: {listMode ? 'Grid' : 'List'}</button>
      <ExploreGrid items={artworks} listMode={listMode} />
    </section>
  );
}
