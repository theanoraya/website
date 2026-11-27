import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import Contact from './Contact';

test('renders contact form and switches India/International budget options', () => {
  render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>
  );

  expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Work Email/i)).toBeInTheDocument();
  expect(screen.getByText(/₹75,000 – ₹2,50,000/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /International \(USD \$\)/i }));
  expect(screen.getByText(/\$4,000 – \$10,000/i)).toBeInTheDocument();
});
