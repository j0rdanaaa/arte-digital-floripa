import React from 'react';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Search from './pages/Search';

export default function App() {
  return (
    <main>
      {/* Minimal routing mock - replace with react-router if needed */}
      <Home />
      <hr />
      <Search />
      <hr />
      <Explore />
    </main>
  );
}
