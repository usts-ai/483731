import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders homepage brand', () => {
  render(<App />);
  const brandElements = screen.getAllByText(/DropFlow/i);
  expect(brandElements.length).toBeGreaterThan(0);
});
