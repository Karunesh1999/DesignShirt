import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  PenTool,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ProductCard } from '../../components/product/ProductCard';
import { catalogService } from '../../services/catalogService';
import { BRAND_INFO, getShopHoursStatus } from '../../utils/brand';

const DIFFERENCE = [
  { icon: PenTool, title: 'Free Custom Art Design', desc: 'Our team helps refine your artwork.' },
  { icon: SlidersHorizontal, title: 'Free Setup', desc: 'No hidden screen setup charges.' },
  { icon: ShieldCheck, title: 'Top National Brands', desc: 'A4, Gildan, Jerzees, Core 365 & more.' },
  { icon: BadgePercent, title: 'Super Competitive Pricing', desc: 'Quote-based pricing tailored to you.' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const categories = catalogService.getCategories();
  const popular = catalogService.getPopular();
  const featured = catalogService.getFeatured();
  const blogPosts = catalogService.getBlogPosts();
  const hours = getShopHoursStatus();

  return (
    <div className="flex flex-col pb-6">
      <TopBar showLogo showSearch showAccount showCart />

      {/* Hero Promotional Banner — Full-width Rounded Bottom Card */}
      <section className="relative w-full">
        <div className="relative w-full h-[250px] rounded-b-[28px] overflow-hidden bg-primary text-white shadow-[var(--shadow-soft)]">
          <img
            src={BRAND_INFO.heroImage}
            alt="Design A Print Now custom apparel"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/45 to-primary/15 px-5 pt-6 pb-6 flex flex-col justify-end">
           

            <h1 className="text-[26px] font-extrabold leading-[1.12] tracking-tight max-w-[260px]">
              Design Your T-Shirt Online
            </h1>

            <p className="text-sm text-white/90 mt-1.5 mb-5">
              {BRAND_INFO.tagline}
            </p>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate('/studio')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-accent hover:bg-accent-hover text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                Start Designing
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/55" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/55" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Shortcuts */}
      <section className="pt-5">
        <div className="flex items-center justify-between px-4 mb-2.5">
          <h2 className="text-base font-bold text-primary">Shop categories</h2>
          <button
            type="button"
            onClick={() => navigate('/categories')}
            className="text-xs font-semibold text-accent cursor-pointer min-h-[36px] inline-flex items-center"
          >
            See all
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => navigate(`/products/${cat.slug}`)}
              className="flex flex-col items-center gap-1.5 shrink-0 w-[86px] cursor-pointer group"
            >
              <div className="w-[72px] h-[72px] rounded-[14px] overflow-hidden bg-surface border border-border group-hover:border-accent transition-colors">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[11px] font-semibold text-text text-center leading-tight">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Apparel */}
      <section className="pt-5">
        <div className="flex items-center justify-between px-4 mb-2.5">
          <h2 className="text-base font-bold text-primary">Popular apparel</h2>
          <button
            type="button"
            onClick={() => navigate('/products/t-shirts')}
            className="text-xs font-semibold text-accent cursor-pointer min-h-[36px] inline-flex items-center"
          >
            Browse catalog
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
          {popular.map((p) => (
            <div key={p.id} className="shrink-0 w-[166px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Discover the Design A Print Difference */}
      <section className="px-4 pt-5">
        <h2 className="text-base font-bold text-primary mb-2.5">
          Discover the Design A Print Difference
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {DIFFERENCE.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="p-3.5 flex flex-col gap-2 border-border/80">
              <div className="w-10 h-10 rounded-[12px] bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-primary leading-snug">
                  {title}
                </h3>
                <p className="text-[11px] text-text-secondary leading-relaxed">
                  {desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 pt-5">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-bold text-primary">Featured products</h2>
          <button
            type="button"
            onClick={() => navigate('/specials')}
            className="text-xs font-semibold text-accent cursor-pointer"
          >
            Specials
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featured.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Customer Enquiry CTA */}
      <section className="px-4 pt-5">
        <div className="rounded-[14px] bg-primary text-white border border-primary p-4 flex flex-col gap-3 shadow-[var(--shadow-soft)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">Call for a custom quote</h2>
              <p className="text-xs text-white/80 mt-0.5">{BRAND_INFO.hours}</p>
            </div>
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                hours.isOpen
                  ? 'bg-success text-white'
                  : 'bg-white/15 text-white'
              }`}
            >
              {hours.label}
            </span>
          </div>
          <div className="flex gap-2">
            <a
              href={BRAND_INFO.phoneHref}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[12px] bg-accent hover:bg-accent-hover text-white text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              {BRAND_INFO.phone}
            </a>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-4 min-h-[44px] rounded-[12px] bg-white/15 text-white border border-white/30 hover:bg-white/25 text-sm font-semibold cursor-pointer transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="pt-5">
        <div className="flex items-center justify-between px-4 mb-2.5">
          <h2 className="text-base font-bold text-primary">Latest blog posts</h2>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="text-xs font-semibold text-accent cursor-pointer"
          >
            View blog
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              padded={false}
              className="shrink-0 w-[230px] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => navigate('/blog')}
                className="text-left w-full cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <span className="text-[10px] font-bold uppercase text-accent">
                    {post.category}
                  </span>
                  <h3 className="text-xs font-bold text-primary line-clamp-2 mt-0.5 leading-snug">
                    {post.title}
                  </h3>
                </div>
              </button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
