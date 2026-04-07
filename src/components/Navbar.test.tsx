import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import Navbar from './Navbar';

test('renders navbar links', () => {
  render(<Navbar />, { wrapper: BrowserRouter });
  expect(screen.getByText(/Products/i)).toBeInTheDocument();
  expect(screen.getByText(/Build/i)).toBeInTheDocument();
  expect(screen.getByText(/Collaborate/i)).toBeInTheDocument();
});
