import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre TINI', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/TINI/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
