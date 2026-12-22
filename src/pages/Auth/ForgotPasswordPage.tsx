import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopBar title="Forgot password" showBack />
      <div className="px-5 py-6 flex flex-col gap-5">
        {sent ? (
          <div className="flex flex-col items-center text-center py-8 gap-3">
            <div className="w-14 h-14 rounded-2xl bg-success/10 text-success flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-bold text-primary">Check your email</h1>
            <p className="text-sm text-text-secondary max-w-[280px]">
              Prototype reset instructions have been queued for {email}.
            </p>
            <Link to="/login" className="w-full mt-2">
              <Button fullWidth variant="primary">
                Back to sign in
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl font-bold text-primary">Reset password</h1>
              <p className="text-sm text-text-secondary mt-1">
                Enter your email address and we will show a prototype confirmation.
              </p>
            </div>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              error={error}
            />
            <Button type="submit" variant="accent" size="lg" fullWidth>
              Send reset link
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
