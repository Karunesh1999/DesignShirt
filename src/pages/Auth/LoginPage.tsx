import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { BRAND_INFO } from '../../utils/brand';
import { useAppStore } from '../../store/useAppStore';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  remember: z.boolean().optional(),
});

type LoginValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAppStore((s) => s.login);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: true },
  });

  const onSubmit = (data: LoginValues) => {
    login({
      name: data.email.split('@')[0],
      email: data.email,
    });
    navigate('/home');
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopBar title="Sign in" showBack />
      <div className="px-5 py-6 flex flex-col gap-6 flex-1">
        <div className="flex flex-col items-start gap-2">
          <img
            src={BRAND_INFO.logo}
            alt={BRAND_INFO.name}
            className="h-9 w-auto object-contain mb-1"
          />
          <h1 className="text-2xl font-bold text-primary">Welcome back</h1>
          <p className="text-sm text-text-secondary">
            Local prototype sign-in for saving designs and quote requests.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            error={errors.password?.message}
            rightElement={
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                className="p-1.5 text-text-secondary hover:text-primary cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            {...register('password')}
          />

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-text cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 accent-primary rounded"
                {...register('remember')}
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="font-semibold text-accent hover:underline">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Login
          </Button>
        </form>

        <p className="text-center text-sm text-text-secondary mt-auto">
          New to Design A Print Now?{' '}
          <Link to="/register" className="font-semibold text-accent hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};
