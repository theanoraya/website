import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Build from './Build';

test('renders build form fields', () => {
  render(<Build />);
  expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Project Type/i)).toBeInTheDocument();
  expect(screen.getByText(/Submit Request/i)).toBeInTheDocument();
});
