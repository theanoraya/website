import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import { ThemeProvider } from '../context/ThemeContext';
import Navbar from './Navbar';

test('renders division dropdown, top-level links, and toggles light/dark theme', () => {
  render(
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </ThemeProvider>
  );

  const divisionsBtn = screen.getByRole('button', { name: /Divisions/i });
  expect(divisionsBtn).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Products/i })).toHaveAttribute('href', '/products');
  expect(screen.getByRole('link', { name: /Services/i })).toHaveAttribute('href', '/services');
  expect(screen.getByRole('link', { name: /Case Studies/i })).toHaveAttribute('href', '/case-studies');
  expect(screen.getByRole('link', { name: /How We Work/i })).toHaveAttribute('href', '/delivery-model');
  expect(screen.getByRole('link', { name: /Book a Strategy Call/i })).toHaveAttribute(
    'href',
    '/contact?intent=strategy-call'
  );

  fireEvent.click(divisionsBtn);
  expect(screen.getByRole('menuitem', { name: /Anoraya AI Studio/i })).toHaveAttribute(
    'href',
    '/ai-studio'
  );
  expect(screen.getByRole('menuitem', { name: /Anoraya Security & Cloud/i })).toHaveAttribute(
    'href',
    '/security-cloud'
  );
  expect(screen.getByRole('menuitem', { name: /Anoraya Software & SaaS/i })).toHaveAttribute(
    'href',
    '/software-saas'
  );
  expect(screen.getByRole('menuitem', { name: /Anoraya Cloud & DevSecOps/i })).toHaveAttribute(
    'href',
    '/cloud-devops'
  );
  expect(screen.getByRole('menuitem', { name: /Anoraya Growth & Revenue/i })).toHaveAttribute(
    'href',
    '/growth'
  );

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
