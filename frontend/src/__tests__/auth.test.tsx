import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthModal } from '../components/AuthModal';

describe('MarketMate AI Authentication Flows', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('validates invalid email format and missing password with role="alert"', async () => {
    const onClose = vi.fn();
    const onAuthSuccess = vi.fn();
    const onRegisterShop = vi.fn();
    const onToast = vi.fn();

    render(
      <AuthModal
        isOpen={true}
        initialMode="login"
        onClose={onClose}
        onAuthSuccess={onAuthSuccess}
        onRegisterShop={onRegisterShop}
        onToast={onToast}
      />
    );

    const emailInput = screen.getByLabelText(/Email or \+91 Mobile Number/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/Enter a valid email/i);

    fireEvent.change(emailInput, { target: { value: 'owner@cafe.in' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In to Workspace/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Please enter your password/i);
  });

  it('completes +91 mobile OTP flow from Send OTP to verification', async () => {
    const onAuthSuccess = vi.fn();
    let capturedOtp = '';
    const onToast = vi.fn((msg: string) => {
      const m = msg.match(/(\d{6})/);
      if (m) capturedOtp = m[1];
    });

    render(
      <AuthModal
        isOpen={true}
        initialMode="login"
        onClose={vi.fn()}
        onAuthSuccess={onAuthSuccess}
        onRegisterShop={vi.fn()}
        onToast={onToast}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Mobile OTP \(\+91\)/i }));
    fireEvent.change(screen.getByLabelText(/Indian Mobile Number/i), { target: { value: '9845012345' } });
    fireEvent.click(screen.getByRole('button', { name: /Send 6-Digit OTP/i }));

    expect(capturedOtp).toMatch(/^\d{6}$/);

    for (let i = 0; i < 6; i++) {
      fireEvent.change(screen.getByLabelText(`OTP digit ${i + 1}`), { target: { value: capturedOtp[i] } });
    }

    fireEvent.click(screen.getByRole('button', { name: /Verify OTP & Enter Desk/i }));

    await waitFor(() => {
      expect(onAuthSuccess).toHaveBeenCalledTimes(1);
    });
    expect(onAuthSuccess.mock.calls[0][0].session.user.phone).toBe('9845012345');
  });

  it('logs in immediately via 1-Click Demo Login (Brew & Bake Café)', async () => {
    const onAuthSuccess = vi.fn();

    render(
      <AuthModal
        isOpen={true}
        initialMode="login"
        onClose={vi.fn()}
        onAuthSuccess={onAuthSuccess}
        onRegisterShop={vi.fn()}
        onToast={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /1-Click Demo Login/i }));

    await waitFor(() => {
      expect(onAuthSuccess).toHaveBeenCalledTimes(1);
    });
    expect(onAuthSuccess.mock.calls[0][0].session.user.fullName).toBe('Karthik Rao');
    expect(onAuthSuccess.mock.calls[0][0].session.user.businessId).toBe('biz_cafe');
  });

  it('validates 2-step registration password strength and mismatch error', () => {
    render(
      <AuthModal
        isOpen={true}
        initialMode="signup"
        onClose={vi.fn()}
        onAuthSuccess={vi.fn()}
        onRegisterShop={vi.fn()}
        onToast={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Owner Full Name/i), { target: { value: 'Meenakshi Devi' } });
    fireEvent.change(screen.getByLabelText(/Email or \+91 Mobile Number/i), {
      target: { value: 'meenakshi@jaipurstudio.in' },
    });
    fireEvent.change(screen.getByLabelText(/Create Password/i), { target: { value: 'Strong#2026' } });
    expect(screen.getByText('Strong')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'Different#1' } });
    fireEvent.click(screen.getByRole('button', { name: /Continue to Shop Setup/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/Passwords do not match/i);
  });
});
