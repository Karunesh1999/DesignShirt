import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { BRAND_INFO, getShopHoursStatus } from '../../utils/brand';

export const ContactPage: React.FC = () => {
  const hours = getShopHoursStatus();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Contact us" showBack showCart />
      <div className="p-4 flex flex-col gap-3">
        <Card className="p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-primary">Contact Information</h2>
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                hours.isOpen ? 'bg-success/10 text-success' : 'bg-bg text-text-secondary'
              }`}
            >
              {hours.label}
            </span>
          </div>
          <p className="flex items-center gap-2 text-sm text-text">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            {BRAND_INFO.location}
          </p>
          <a href={BRAND_INFO.phoneHref} className="flex items-center gap-2 text-sm text-primary font-semibold min-h-[40px]">
            <Phone className="w-4 h-4 text-accent shrink-0" />
            {BRAND_INFO.phone}
          </a>
          <a href={BRAND_INFO.emailHref} className="flex items-center gap-2 text-sm text-primary font-semibold min-h-[40px]">
            <Mail className="w-4 h-4 text-accent shrink-0" />
            {BRAND_INFO.email}
          </a>
          <p className="flex items-center gap-2 text-xs text-text-secondary">
            <Clock className="w-4 h-4 shrink-0" />
            {BRAND_INFO.hours}
          </p>
        </Card>

        <Card className="p-4">
          <h2 className="text-sm font-bold text-primary mb-3">Send us a Message</h2>
          {sent ? (
            <div className="flex flex-col items-center text-center py-4 gap-2">
              <CheckCircle2 className="w-8 h-8 text-success" />
              <p className="text-sm font-semibold text-primary">Message received</p>
              <p className="text-xs text-text-secondary">
                Leave your info and our team will reply shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-msg" className="text-xs font-semibold text-text">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full p-3 text-sm bg-surface text-text border border-border rounded-[12px]"
                />
              </div>
              <Button type="submit" variant="accent" fullWidth>
                Send message
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
};
