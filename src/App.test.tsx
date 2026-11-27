import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

window.scrollTo = vi.fn();

test('renders Anoraya hero and navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    /Build Scalable Secure Software Solutions for/i
  );
  expect(screen.getAllByText(/ANORAYA/i).length).toBeGreaterThan(0);
});
