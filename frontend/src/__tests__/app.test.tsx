import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('MarketMate AI App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline in test')) as unknown as typeof fetch;
  });

  it('renders semantic landmarks, skip link, hero headline, and command center without crashing', async () => {
    await act(async () => {
      render(<App />);
    });

    expect(screen.getByRole('link', { name: /Skip to main content/i })).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: /Write WhatsApp promos, plan festival offers, and track what sells—in 2 minutes\./i,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /Marketing Command Center/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Zero-Jargon Promo & Reel Builder/i })).toBeInTheDocument();
  });

  it('switches demo businesses and updates command center context cleanly', async () => {
    await act(async () => {
      render(<App />);
    });

    const boutiqueButton = screen.getByRole('button', { name: /Jaipur Ethnic Studio/i });
    await act(async () => {
      fireEvent.click(boutiqueButton);
    });

    await waitFor(() => {
      expect(screen.getByText(/MI Road, Jaipur • Festive Handblock Preview Active/i)).toBeInTheDocument();
    });

    const bakerButton = screen.getByRole('button', { name: /Mumbai Home Baker/i });
    await act(async () => {
      fireEvent.click(bakerButton);
    });

    await waitFor(() => {
      expect(screen.getByText(/Bandra, Mumbai • Weekend Pre-Order Campaign Active/i)).toBeInTheDocument();
    });
  });

  it('toggles workspace language between English, Hinglish, and Hindi cleanly', async () => {
    await act(async () => {
      render(<App />);
    });

    const englishButtons = screen.getAllByRole('button', { name: 'English' });
    await act(async () => {
      fireEvent.click(englishButtons[0]);
    });
    expect(screen.getByRole('status')).toHaveTextContent(/Language switched to English/i);

    const hindiButtons = screen.getAllByRole('button', { name: 'हिंदी' });
    await act(async () => {
      fireEvent.click(hindiButtons[0]);
    });
    expect(screen.getByRole('status')).toHaveTextContent(/Language switched to हिंदी/i);

    const hinglishButtons = screen.getAllByRole('button', { name: 'Hinglish' });
    await act(async () => {
      fireEvent.click(hinglishButtons[0]);
    });
    expect(screen.getByRole('status')).toHaveTextContent(/Language switched to Hinglish/i);
  });
});
