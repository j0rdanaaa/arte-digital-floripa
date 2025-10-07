import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../components/SearchBar';

test('calls onSearch with input value when submitted', () => {
  const onSearch = jest.fn();
  render(<SearchBar onSearch={onSearch} />);

  const input = screen.getByLabelText('search-input');
  fireEvent.change(input, { target: { value: 'fisherman' } });

  const button = screen.getByText(/search/i);
  fireEvent.click(button);

  expect(onSearch).toHaveBeenCalledWith('fisherman');
});
