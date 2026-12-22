import type { QuoteOrder } from '../types';

export const ORDER_STATUS_STEPS = [
  'Requested',
  'Quoted',
  'Design Approved',
  'Printing',
  'Shipped',
  'Delivered',
] as const;

export const SAMPLE_ORDERS: QuoteOrder[] = [
  {
    id: 'sample-1',
    referenceNumber: 'DAP-SAMPLE-1042',
    createdAt: '2026-12-10T15:30:00.000Z',
    status: 'Printing',
    isSample: true,
    items: [
      {
        id: 'sq-1',
        productId: 'adult-hooded-pullover-sweatshirt',
        productName: 'Adult Hooded Pullover Sweatshirt',
        sku: '996',
        image: '/assets/products/sweatshirt-996.jpg',
        colorName: 'Navy',
        colorHex: '#142B45',
        sizeQuantities: { M: 10, L: 15, XL: 5 },
        totalQuantity: 30,
        printLocations: ['front', 'back'],
      },
    ],
    contact: {
      name: 'Charleston Youth Athletics (Sample)',
      email: 'coach@example.com',
      phone: '(843) 555-0199',
      organization: 'Charleston Youth Athletics',
      eventType: 'Schools',
      shippingState: 'SC',
      shippingZip: '29401',
    },
  },
  {
    id: 'sample-2',
    referenceNumber: 'DAP-SAMPLE-1018',
    createdAt: '2026-11-28T11:15:00.000Z',
    status: 'Delivered',
    isSample: true,
    items: [
      {
        id: 'sq-2',
        productId: 'gildan-g200-mens-ultra-cotton-t-shirt',
        productName: "Gildan G200 Men's Ultra Cotton T Shirt",
        sku: 'G200',
        image: '/assets/products/tshirt-g200.jpg',
        colorName: 'Orange',
        colorHex: '#E96B2C',
        sizeQuantities: { L: 12, XL: 12 },
        totalQuantity: 24,
        printLocations: ['front'],
      },
    ],
    contact: {
      name: 'Harbor Community Event (Sample)',
      email: 'events@example.com',
      phone: '(843) 555-0144',
      organization: 'Harbor Community',
      eventType: 'Events & festivals',
      shippingState: 'SC',
      shippingZip: '29403',
    },
  },
];
