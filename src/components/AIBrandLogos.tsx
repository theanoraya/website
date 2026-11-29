import type { ReactNode } from 'react';

export interface AIBrandItem {
  id: string;
  name: string;
  renderLogo: (uid: string) => ReactNode;
}

/**
 * Monochrome-by-default brand SVG marks for AI Studio marquee.
 * Each SVG renders a `currentColor` monochrome layer (crisp black in light mode,
 * crisp white in dark mode) and crossfades to its full-color brand layer on hover.
 */
export const AI_BRAND_LOGOS: AIBrandItem[] = [
  {
    id: 'openai',
    name: 'OpenAI GPT-4o',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.2a4.4 4.4 0 0 1 3.8 2.2l3.8 2.2a4.4 4.4 0 0 1 1.6 6l-2.2 3.8a4.4 4.4 0 0 1-6 1.6L9.2 16.8" />
          <path d="M12 20.8a4.4 4.4 0 0 1-3.8-2.2l-3.8-2.2a4.4 4.4 0 0 1-1.6-6L5 6.6a4.4 4.4 0 0 1 6-1.6l3.8 2.2" />
          <polygon points="12,8.4 15.1,10.2 15.1,13.8 12,15.6 8.9,13.8 8.9,10.2" />
        </g>
        <g className="ai-logo-color" fill="none" stroke="#10a37f" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.2a4.4 4.4 0 0 1 3.8 2.2l3.8 2.2a4.4 4.4 0 0 1 1.6 6l-2.2 3.8a4.4 4.4 0 0 1-6 1.6L9.2 16.8" />
          <path d="M12 20.8a4.4 4.4 0 0 1-3.8-2.2l-3.8-2.2a4.4 4.4 0 0 1-1.6-6L5 6.6a4.4 4.4 0 0 1 6-1.6l3.8 2.2" />
          <polygon points="12,8.4 15.1,10.2 15.1,13.8 12,15.6 8.9,13.8 8.9,10.2" />
        </g>
      </svg>
    ),
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="currentColor">
          <path d="M13.8 4h2.5L21 20h-2.5l-1-3.4h-4.9L11.6 20H9.1L13.8 4zm-.5 10.3h3.5L15 8.1l-1.7 6.2z" />
          <path d="M7.6 4h2.4l-4.7 16H2.9L7.6 4z" />
        </g>
        <g className="ai-logo-color" fill="#d97757">
          <path d="M13.8 4h2.5L21 20h-2.5l-1-3.4h-4.9L11.6 20H9.1L13.8 4zm-.5 10.3h3.5L15 8.1l-1.7 6.2z" />
          <path d="M7.6 4h2.4l-4.7 16H2.9L7.6 4z" />
        </g>
      </svg>
    ),
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    renderLogo: (uid) => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`gemini-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285f4" />
            <stop offset="50%" stopColor="#9b72cb" />
            <stop offset="100%" stopColor="#d96570" />
          </linearGradient>
        </defs>
        <g className="ai-logo-mono" fill="currentColor">
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
        </g>
        <g className="ai-logo-color" fill={`url(#gemini-grad-${uid})`}>
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
        </g>
      </svg>
    ),
  },
  {
    id: 'llama-mistral',
    name: 'Llama 3 & Mistral',
    renderLogo: (uid) => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`llama-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0668e1" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <g className="ai-logo-mono" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.5 16.5C4.5 16.5 3 14.5 3 12c0-2.8 2-4.5 4.2-4.5 2.5 0 4.8 4.5 4.8 4.5s2.3-4.5 4.8-4.5C19 7.5 21 9.2 21 12c0 2.5-1.5 4.5-4.5 4.5-2.3 0-4.5-3.2-4.5-3.2s-2.2 3.2-4.5 3.2z" />
        </g>
        <g className="ai-logo-color" fill="none" stroke={`url(#llama-grad-${uid})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.5 16.5C4.5 16.5 3 14.5 3 12c0-2.8 2-4.5 4.2-4.5 2.5 0 4.8 4.5 4.8 4.5s2.3-4.5 4.8-4.5C19 7.5 21 9.2 21 12c0 2.5-1.5 4.5-4.5 4.5-2.3 0-4.5-3.2-4.5-3.2s-2.2 3.2-4.5 3.2z" />
        </g>
      </svg>
    ),
  },
  {
    id: 'langgraph',
    name: 'LangGraph & CrewAI',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.3 10.8L15.7 7.2M8.3 13.2l7.4 3.6M18 8.5v7" />
        </g>
        <g className="ai-logo-color" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8.3 10.8L15.7 7.2M8.3 13.2l7.4 3.6M18 8.5v7" stroke="#38bdf8" />
          <circle cx="6" cy="12" r="2.5" fill="#10b981" stroke="#10b981" />
          <circle cx="18" cy="6" r="2.5" fill="#3b82f6" stroke="#3b82f6" />
          <circle cx="18" cy="18" r="2.5" fill="#8b5cf6" stroke="#8b5cf6" />
        </g>
      </svg>
    ),
  },
  {
    id: 'qdrant',
    name: 'Qdrant & pgvector',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" />
          <path d="M12 12l8-5M12 12v9.5M12 12L4 7" />
        </g>
        <g className="ai-logo-color" fill="none" strokeWidth="1.8" strokeLinejoin="round">
          <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" stroke="#dc244c" fill="rgba(220,36,76,0.14)" />
          <path d="M12 12l8-5M12 12v9.5M12 12L4 7" stroke="#3b82f6" />
        </g>
      </svg>
    ),
  },
  {
    id: 'vllm',
    name: 'vLLM & Ollama',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="currentColor">
          <path d="M13.2 2.5L5.5 13h5.8l-1.5 8.5L18.5 11h-5.8l.5-8.5z" />
        </g>
        <g className="ai-logo-color">
          <path d="M13.2 2.5L5.5 13h5.8l-1.5 8.5L18.5 11h-5.8l.5-8.5z" fill="#f59e0b" stroke="#0ea5e9" strokeWidth="1" strokeLinejoin="round" />
        </g>
      </svg>
    ),
  },
  {
    id: 'aws-bedrock',
    name: 'AWS Bedrock',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3z" />
          <path d="M7.5 14.5c2.8 1.6 6.2 1.6 9 0" strokeLinecap="round" />
        </g>
        <g className="ai-logo-color" fill="none" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3z" stroke="#ff9900" fill="rgba(255,153,0,0.14)" />
          <path d="M7.5 14.5c2.8 1.6 6.2 1.6 9 0" stroke="#ff9900" strokeLinecap="round" />
        </g>
      </svg>
    ),
  },
  {
    id: 'azure-openai',
    name: 'Azure OpenAI',
    renderLogo: (uid) => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`azure-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0078d4" />
            <stop offset="100%" stopColor="#50e6ff" />
          </linearGradient>
        </defs>
        <g className="ai-logo-mono" fill="currentColor">
          <path d="M13.1 3.5L5.2 18.2h4.2l1.6-3.2h5.2l-1.9-3.6-2.2 1.2 2.7-5.5L19.5 18.2H22L13.1 3.5z" />
        </g>
        <g className="ai-logo-color" fill={`url(#azure-grad-${uid})`}>
          <path d="M13.1 3.5L5.2 18.2h4.2l1.6-3.2h5.2l-1.9-3.6-2.2 1.2 2.7-5.5L19.5 18.2H22L13.1 3.5z" />
        </g>
      </svg>
    ),
  },
  {
    id: 'wandb',
    name: 'Weights & Biases',
    renderLogo: () => (
      <svg viewBox="0 0 24 24" className="ai-brand-svg" aria-hidden="true">
        <g className="ai-logo-mono" fill="currentColor">
          <circle cx="6" cy="7" r="2.2" />
          <circle cx="12" cy="7" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="9" cy="12" r="2.2" />
          <circle cx="15" cy="12" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
        </g>
        <g className="ai-logo-color" fill="#ffbe00">
          <circle cx="6" cy="7" r="2.2" />
          <circle cx="12" cy="7" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="9" cy="12" r="2.2" />
          <circle cx="15" cy="12" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
        </g>
      </svg>
    ),
  },
];

