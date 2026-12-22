import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TopBar } from '../../components/navigation/TopBar';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useAppStore } from '../../store/useAppStore';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Enter your full name'),
    email: z.string().email('Enter a valid email address'),
    phone: z.string().min(7, 'Enter a valid phone number'),
    password: z.string().min(6, 'At least 6 characters'),
    confirmPassword: z.string(),
    terms: z.boolean().refine((v) => v, 'Please accept the terms'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAppStore((s) => s.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false },
  });

  const onSubmit = (data: RegisterValues) => {
    login({
      name: data.fullName,
      email: data.email,
      phone: data.phone,
    });
    navigate('/verify');
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopBar title="Create account" showBack />
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="px-5 py-6 flex flex-col gap-3.5 flex-1"
      >
        <div>
          <h1 className="text-2xl font-bold text-primary">Get started</h1>
          <p className="text-sm text-text-secondary mt-0.5">
            Create a local prototype profile to save designs and quotes.
          </p>
        </div>

        <Input
          label="Full name"
          placeholder="Alex Morgan"
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <Input
          label="Email"
          type="email"
          placeholder="alex@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="(843) 555-0123"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Input
          label="Password"
          type="password"
          placeholder="At least 6 characters"
          error={errors.password?.message}
          {...register('password')}
        />
        <Input
          label="Confirm password"
          type="password"
          placeholder="Re-enter password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div className="flex flex-col gap-1">
          <label className="inline-flex items-start gap-2 text-xs text-text-secondary cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 mt-0.5 accent-primary rounded"
              {...register('terms')}
            />
            <span>
              I accept the prototype Terms &amp; Conditions and Privacy Policy.
            </span>
          </label>
          {errors.terms && (
            <p className="text-xs text-error" role="alert">
              {errors.terms.message}
            </p>
          )}
        </div>

        <Button type="submit" variant="accent" size="lg" fullWidth className="mt-2">
          Create account
        </Button>

        <p className="text-center text-sm text-text-secondary mt-auto pt-3">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};
