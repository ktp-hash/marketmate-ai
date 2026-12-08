import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('MarketMate AI App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline in test')) as unknown as typeof fetch;
  });

  it('renders the hero headline, command center, and content studio without crashing', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /Write WhatsApp promos, plan festival offers, and track what sells—in 2 minutes\./i,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /Marketing Command Center/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Zero-Jargon Promo & Reel Builder/i })).toBeInTheDocument();
  });

  it('toggles workspace language between English, Hinglish, and Hindi cleanly', () => {
    render(<App />);

    const englishButtons = screen.getAllByRole('button', { name: 'English' });
    fireEvent.click(englishButtons[0]);
    expect(screen.getByRole('status')).toHaveTextContent(/Language switched to English/i);

    const hindiButtons = screen.getAllByRole('button', { name: 'हिंदी' });
    fireEvent.click(hindiButtons[0]);
    expect(screen.getByRole('status')).toHaveTextContent(/Language switched to हिंदी/i);

    const hinglishButtons = screen.getAllByRole('button', { name: 'Hinglish' });
    fireEvent.click(hinglishButtons[0]);
    expect(screen.getByRole('status')).toHaveTextContent(/Language switched to Hinglish/i);
  });
});
