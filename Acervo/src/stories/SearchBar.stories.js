import React from 'react';
import SearchBar from '../components/SearchBar';

export default {
  title: 'Components/SearchBar',
  component: SearchBar
};

export const Default = {
  args: {
    onSearch: (value) => { console.log('Search:', value); }
  }
};
