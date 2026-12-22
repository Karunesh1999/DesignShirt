import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Calendar as CalendarIcon, X } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Calendar } from '../../components/ui/calendar';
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
  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };
    if (calendarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [calendarOpen]);

  const {
    register,
    control,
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
            <Controller
              name="eventType"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="eventType">
                    <SelectValue placeholder="Select event / group type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Schools">Schools</SelectItem>
                    <SelectItem value="Churches">Churches</SelectItem>
                    <SelectItem value="Corporate branding">Corporate branding</SelectItem>
                    <SelectItem value="Events & festivals">Events &amp; festivals</SelectItem>
                    <SelectItem value="Family reunions">Family reunions</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="flex flex-col gap-1.5 relative" ref={calendarRef}>
            <label htmlFor="dateNeeded" className="text-xs font-semibold text-text">
              Date needed (optional)
            </label>
            <Controller
              name="dateNeeded"
              control={control}
              render={({ field }) => {
                const selectedDate = field.value
                  ? new Date(`${field.value}T00:00:00`)
                  : undefined;

                const formatDisplay = (d: Date) =>
                  d.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });

                const toISODate = (d: Date) => {
                  const y = d.getFullYear();
                  const m = String(d.getMonth() + 1).padStart(2, '0');
                  const day = String(d.getDate()).padStart(2, '0');
                  return `${y}-${m}-${day}`;
                };

                return (
                  <>
                    <button
                      id="dateNeeded"
                      type="button"
                      onClick={() => setCalendarOpen((o) => !o)}
                      className="flex w-full min-h-[46px] items-center justify-between gap-2 rounded-[12px] border border-border bg-surface px-3 py-2 text-sm text-text transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4 text-text-secondary shrink-0" />
                        <span className={selectedDate ? 'text-text' : 'text-text-secondary'}>
                          {selectedDate ? formatDisplay(selectedDate) : 'Pick a date'}
                        </span>
                      </span>
                      {selectedDate && (
                        <X
                          className="h-4 w-4 text-text-secondary hover:text-text"
                          onClick={(e) => {
                            e.stopPropagation();
                            field.onChange('');
                          }}
                        />
                      )}
                    </button>
                    {calendarOpen && (
                      <div className="absolute left-0 top-full mt-1 z-50 rounded-[12px] border border-border bg-surface shadow-lg">
                        <Calendar
                          selected={selectedDate}
                          onSelect={(date) => {
                            field.onChange(date ? toISODate(date) : '');
                            setCalendarOpen(false);
                          }}
                        />
                      </div>
                    )}
                  </>
                );
              }}
            />
          </div>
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
