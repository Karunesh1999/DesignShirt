import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, Circle, Phone, RotateCcw } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ORDER_STATUS_STEPS, SAMPLE_ORDERS } from '../../data/sampleOrders';
import { useAppStore } from '../../store/useAppStore';
import { BRAND_INFO } from '../../utils/brand';

export const OrdersPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { orders, addToCart } = useAppStore();

  const allOrders = [...orders, ...SAMPLE_ORDERS];
  const selected = id ? allOrders.find((o) => o.id === id) : undefined;

  if (selected) {
    const activeIdx = ORDER_STATUS_STEPS.indexOf(selected.status);
    return (
      <div className="flex flex-col pb-6">
        <TopBar title={selected.referenceNumber} showBack />
        <div className="p-4 flex flex-col gap-3">
          {selected.isSample && (
            <div className="px-3 py-2 rounded-[12px] bg-accent/10 text-xs font-semibold text-primary">
              Sample order record for demonstration.
            </div>
          )}

          <Card>
            <h2 className="text-sm font-bold text-primary mb-3">Status timeline</h2>
            <div className="flex flex-col gap-3">
              {ORDER_STATUS_STEPS.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  {i <= activeIdx ? (
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-border shrink-0" />
                  )}
                  <span className={`text-sm ${i <= activeIdx ? 'font-semibold text-primary' : 'text-text-secondary'}`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-sm font-bold text-primary mb-2">Items</h2>
            <div className="divide-y divide-border">
              {selected.items.map((item) => (
                <div key={item.id} className="py-2 flex items-center gap-3">
                  <img
                    src={item.designThumbnail || item.image}
                    alt={item.productName}
                    className="w-12 h-12 rounded-[8px] bg-bg object-contain p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-primary truncate">{item.productName}</p>
                    <p className="text-xs text-text-secondary">{item.colorName} • {item.totalQuantity} pcs</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Button
            variant="accent"
            fullWidth
            onClick={() => {
              selected.items.forEach((item) =>
                addToCart({ ...item, id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` })
              );
              navigate('/cart');
            }}
          >
            <RotateCcw className="w-4 h-4" />
            Reorder design
          </Button>
          <a
            href={BRAND_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-[12px] bg-surface border border-border text-primary text-sm font-semibold"
          >
            <Phone className="w-4 h-4 text-accent" />
            Contact support
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Orders & quotes" showBack />
      <div className="p-4 flex flex-col gap-3">
        <div className="px-3 py-2 rounded-[12px] bg-primary/5 text-xs font-medium text-primary">
          Submitted quote requests appear alongside sample demonstration records.
        </div>
        {allOrders.map((o) => (
          <Card key={o.id} padded={false}>
            <button
              type="button"
              onClick={() => navigate(`/orders/${o.id}`)}
              className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-bg/50"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-primary">{o.referenceNumber}</span>
                  {o.isSample && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-bg text-text-secondary border border-border">
                      Sample
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary mt-0.5">
                  {o.items.length} {o.items.length === 1 ? 'item' : 'items'} • {o.contact.eventType}
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                {o.status}
              </span>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};
