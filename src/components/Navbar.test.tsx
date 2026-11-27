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

  expect(screen.getByText(/Products/i)).toBeInTheDocument();
  expect(screen.getByText(/Services/i)).toBeInTheDocument();
  expect(screen.getByText(/About Us/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /AI Studio/i })).toHaveAttribute('href', '/ai-studio');
  expect(screen.getByText(/Contact Us/i)).toBeInTheDocument();

  const toggleBtn = screen.getByRole('button', { name: /switch to/i });
  const initialTheme = document.documentElement.getAttribute('data-theme');
  fireEvent.click(toggleBtn);
  const nextTheme = document.documentElement.getAttribute('data-theme');
  expect(nextTheme).not.toBe(initialTheme);
});

test('adds scrolled class when page is scrolled past threshold', () => {
  render(
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </ThemeProvider>
  );

  const header = document.querySelector('.navbar-wrapper');
  expect(header).not.toBeNull();
  expect(header).not.toHaveClass('scrolled');

  Object.defineProperty(window, 'scrollY', { value: 100, writable: true, configurable: true });
  fireEvent.scroll(window);
  expect(header).toHaveClass('scrolled');

  Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
  fireEvent.scroll(window);
  expect(header).not.toHaveClass('scrolled');
});
