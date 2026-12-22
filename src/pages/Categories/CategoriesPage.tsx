import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { catalogService } from '../../services/catalogService';

export const CategoriesPage: React.FC = () => {
  const navigate = useNavigate();
  const categories = catalogService.getCategories();

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="All categories" showSearch showCart />
      <div className="p-4 grid grid-cols-2 gap-3">
        {categories.map((cat) => (
          <Card key={cat.slug} padded={false} className="overflow-hidden">
            <button
              type="button"
              onClick={() => navigate(`/products/${cat.slug}`)}
              className="w-full text-left flex flex-col h-full cursor-pointer group"
            >
              <div className="w-full aspect-square bg-bg overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                <div>
                  <h2 className="text-sm font-bold text-primary leading-snug">
                    {cat.name}
                  </h2>
                  {/* <p className="text-[11px] text-text-secondary line-clamp-2 mt-0.5">
                    {cat.description}
                  </p> */}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Explore ({cat.count})
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};
