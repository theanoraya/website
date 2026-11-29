import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import AIStudio from './AIStudio';

test('renders AI Studio hero, capabilities, and switches interactive blueprints', async () => {
  render(
    <MemoryRouter>
      <AIStudio />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    /Build Production-Grade AI Agents, RAG & Automation/i
  );

  expect(
    screen.getByText(/Tool-Calling AI Agents That Execute Real Business Workflows/i)
  ).toBeInTheDocument();

  expect(
    screen.getByRole('img', { name: /Anoraya AI orchestration vector diagram/i })
  ).toBeInTheDocument();

  expect(screen.getAllByText(/Anthropic Claude/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/OpenAI GPT-4o/i).length).toBeGreaterThan(0);

  const ragTab = screen.getByRole('tab', { name: /Enterprise RAG & Search/i });
  fireEvent.click(ragTab);

  expect(
    await screen.findByText(/Citation-Backed Answers Across Millions of Internal Docs/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/rag-retrieval-pipeline\.py/i)).toBeInTheDocument();

  const faqButton = screen.getByRole('button', {
    name: /How fast can we launch an AI pilot in production\?/i,
  });
  fireEvent.click(faqButton);
  expect(
    screen.getByText(/typically reaches pilot in 2–4 weeks/i)
  ).toBeInTheDocument();
});
