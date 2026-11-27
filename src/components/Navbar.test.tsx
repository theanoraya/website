import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import { ThemeProvider } from '../context/ThemeContext';
import Navbar from './Navbar';

test('renders navbar links and toggles light/dark theme', () => {
  render(
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </ThemeProvider>
  );

  expect(screen.getByText(/Solutions/i)).toBeInTheDocument();
  expect(screen.getByText(/Case Studies/i)).toBeInTheDocument();
  expect(screen.getByText(/About Us/i)).toBeInTheDocument();
  expect(screen.getByText(/Contact Us/i)).toBeInTheDocument();

  const toggleBtn = screen.getByRole('button', { name: /switch to/i });
  const initialTheme = document.documentElement.getAttribute('data-theme');
  fireEvent.click(toggleBtn);
  const nextTheme = document.documentElement.getAttribute('data-theme');
  expect(nextTheme).not.toBe(initialTheme);
});
