import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2 } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useAppStore } from '../../store/useAppStore';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  organization: z.string().optional(),
  eventType: z.string().min(1),
  dateNeeded: z.string().optional(),
  shippingState: z.string().min(2, 'Enter state').max(20),
  shippingZip: z.string().min(5, 'Enter valid ZIP').max(10),
  notes: z.string().optional(),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, user, addOrder, clearCart } = useAppStore();
  const [refNum, setRefNum] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: user.name !== 'Guest Shopper' ? user.name : '',
      email: user.email,
      phone: user.phone,
      organization: user.organization,
      eventType: 'Schools',
      shippingState: 'SC',
      shippingZip: '',
    },
  });

  const onSubmit = (data: CheckoutValues) => {
    const referenceNumber = `DAP-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    addOrder({
      id: `ord-${Date.now()}`,
      referenceNumber,
      createdAt: new Date().toISOString(),
      status: 'Requested',
      items: [...cart],
      contact: data,
    });
    clearCart();
    setRefNum(referenceNumber);
  };

  if (refNum) {
    return (
      <div className="flex flex-col pb-6">
        <TopBar title="Request confirmed" />
        <div className="p-4">
          <Card className="p-6 flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-success/10 text-success flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-bold text-primary">
              Quote request received
            </h1>
            <span className="text-xs font-semibold text-primary bg-bg px-3 py-1.5 rounded-full">
              Demo Reference: {refNum}
            </span>
            <p className="text-sm text-text-secondary leading-relaxed">
              A team member from Design A Print Now will contact you with custom pricing.
            </p>
            <div className="flex flex-col gap-2 w-full mt-2">
              <Button variant="accent" fullWidth onClick={() => navigate('/orders')}>
                View orders &amp; quotes
              </Button>
              <Button variant="outline" fullWidth onClick={() => navigate('/home')}>
                Back to home
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Request quote" showBack />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-4 flex flex-col gap-3">
        <Card className="flex flex-col gap-3">
          <h2 className="text-sm font-bold text-primary">Contact details</h2>
          <Input label="Full name" error={errors.name?.message} {...register('name')} />
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <Input label="Phone" type="tel" error={errors.phone?.message} {...register('phone')} />
          <Input label="Organization (optional)" {...register('organization')} />
        </Card>

        <Card className="flex flex-col gap-3">
          <h2 className="text-sm font-bold text-primary">Shipping &amp; event</h2>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="eventType" className="text-xs font-semibold text-text">
              Event / Group type
            </label>
            <select
              id="eventType"
              className="w-full min-h-[46px] px-3 text-sm bg-surface text-text border border-border rounded-[12px]"
              {...register('eventType')}
            >
              <option>Schools</option>
              <option>Churches</option>
              <option>Corporate branding</option>
              <option>Events &amp; festivals</option>
              <option>Family reunions</option>
              <option>Other</option>
            </select>
          </div>
          <Input label="Date needed (optional)" type="date" {...register('dateNeeded')} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="State" error={errors.shippingState?.message} {...register('shippingState')} />
            <Input label="ZIP code" error={errors.shippingZip?.message} {...register('shippingZip')} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="checkout-notes" className="text-xs font-semibold text-text">
              Notes (optional)
            </label>
            <textarea
              id="checkout-notes"
              rows={3}
              className="w-full p-3 text-sm bg-surface text-text border border-border rounded-[12px]"
              placeholder="Ink colors, artwork details, or sizing notes..."
              {...register('notes')}
            />
          </div>
        </Card>

        <Button type="submit" variant="accent" size="lg" fullWidth>
          Submit quote request ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </Button>
      </form>
    </div>
  );
};
