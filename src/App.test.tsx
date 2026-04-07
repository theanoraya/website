import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders Anoraya brand name', () => {
  render(<App />);
  expect(screen.getByText(/Anoraya/i)).toBeInTheDocument();
});
