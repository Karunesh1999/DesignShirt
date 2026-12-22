import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Button } from '../../components/common/Button';

export const VerifyOtpPage: React.FC = () => {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const [resent, setResent] = useState(false);

  const handleChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    setError('');
  };

  const handleVerify = () => {
    if (digits.join('').length < 4) {
      setError('Enter all 4 verification digits (any digits work in prototype).');
      return;
    }
    setVerified(true);
    setTimeout(() => navigate('/home'), 1100);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopBar title="Verify account" showBack />
      <div className="px-5 py-8 flex flex-col items-center text-center gap-5">
        {verified ? (
          <>
            <div className="w-16 h-16 rounded-2xl bg-success/10 text-success flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-bold text-primary">Verified!</h1>
            <p className="text-sm text-text-secondary">
              Taking you to Design A Print Now...
            </p>
          </>
        ) : (
          <>
            <div>
              <h1 className="text-2xl font-bold text-primary">
                Enter verification code
              </h1>
              <p className="text-sm text-text-secondary mt-1">
                Demo mode: enter any 4 digits to verify your local profile.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3">
              {digits.map((d, i) => (
                <input
                  key={i}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`Verification digit ${i + 1}`}
                  value={d}
                  onChange={(e) => handleChange(i, e.target.value)}
                  className="w-14 h-14 text-center text-xl font-bold text-primary bg-bg border border-border rounded-[14px] focus:border-accent"
                />
              ))}
            </div>
            {error && <p className="text-xs text-error">{error}</p>}
            <Button variant="accent" size="lg" fullWidth onClick={handleVerify}>
              Verify
            </Button>
            <button
              type="button"
              onClick={() => setResent(true)}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer min-h-[44px]"
            >
              {resent ? 'Prototype code resent!' : 'Resend code'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
