import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  HelpCircle,
  LogIn,
  LogOut,
  Mail,
  Palette,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { useAppStore } from '../../store/useAppStore';
import { BRAND_INFO } from '../../utils/brand';

export const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, savedDesigns, orders } = useAppStore();

  const links = [
    { icon: Palette, label: 'Saved designs', sub: `${savedDesigns.length} saved drafts`, to: '/saved-designs' },
    { icon: ClipboardList, label: 'Orders & quotes', sub: `${orders.length} submitted`, to: '/orders' },
    { icon: Sparkles, label: 'Specials', sub: 'Current promotions & quote offers', to: '/specials' },
    { icon: BookOpen, label: 'Blog', sub: 'Tips for custom printing', to: '/blog' },
    { icon: Phone, label: 'Contact us', sub: BRAND_INFO.location, to: '/contact' },
    { icon: HelpCircle, label: 'Support & FAQ', sub: 'Hours, art help & shipping', to: '/support' },
  ];

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Account" showCart />

      <div className="p-4 flex flex-col gap-3">
        <Card className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-primary truncate">{user.name}</h2>
              <p className="text-xs text-text-secondary truncate">
                {user.email || 'Local prototype profile'}
              </p>
            </div>
          </div>
          {user.isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="tap-target px-3 rounded-[10px] bg-bg text-xs font-semibold text-primary inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="tap-target px-3 rounded-[10px] bg-accent text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign in
            </button>
          )}
        </Card>

        <Card padded={false} className="overflow-hidden divide-y divide-border">
          {links.map(({ icon: Icon, label, sub, to }) => (
            <button
              key={to}
              type="button"
              onClick={() => navigate(to)}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-bg/50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[10px] bg-bg text-primary flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{label}</p>
                  <p className="text-xs text-text-secondary">{sub}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-text-secondary" />
            </button>
          ))}
        </Card>

        <Card className="p-4 flex flex-col gap-2">
          <a href={BRAND_INFO.phoneHref} className="flex items-center gap-2 text-sm text-primary font-medium min-h-[40px]">
            <Phone className="w-4 h-4 text-accent" />
            {BRAND_INFO.phone}
          </a>
          <a href={BRAND_INFO.emailHref} className="flex items-center gap-2 text-sm text-primary font-medium min-h-[40px]">
            <Mail className="w-4 h-4 text-accent" />
            {BRAND_INFO.email}
          </a>
          <p className="text-xs text-text-secondary pt-1">{BRAND_INFO.hours}</p>
        </Card>

        <div className="flex items-center justify-center gap-6 text-xs text-text-secondary pt-1">
          <a href={BRAND_INFO.termsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary min-h-[40px]">
            Terms &amp; Conditions <ExternalLink className="w-3 h-3" />
          </a>
          <a href={BRAND_INFO.privacyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary min-h-[40px]">
            Privacy Policy <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
