import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { BLOG_POSTS } from '../data/blogPosts';
import type { Category, CategorySlug, Product } from '../types';

export const catalogService = {
  getCategories(): Category[] {
    return CATEGORIES;
  },

  getCategory(slug?: string): Category | undefined {
    return CATEGORIES.find((c) => c.slug === slug);
  },

  getProducts(params?: {
    category?: CategorySlug | 'all';
    search?: string;
    brand?: string;
    sort?: 'name-asc' | 'name-desc';
  }): Product[] {
    let list = [...PRODUCTS];

    if (params?.category && params.category !== 'all') {
      list = list.filter((p) => p.category === params.category);
    }

    if (params?.brand && params.brand !== 'All') {
      list = list.filter((p) => p.brand === params.brand);
    }

    if (params?.search?.trim()) {
      const q = params.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (params?.sort === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (params?.sort === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  },

  getProductById(id: string): Product | undefined {
    return PRODUCTS.find((p) => p.id === id);
  },

  getPopular(): Product[] {
    return PRODUCTS.filter((p) => p.popular);
  },

  getFeatured(): Product[] {
    return PRODUCTS.filter((p) => p.featured);
  },

  getBrands(category?: CategorySlug | 'all'): string[] {
    const list =
      category && category !== 'all'
        ? PRODUCTS.filter((p) => p.category === category)
        : PRODUCTS;
    return ['All', ...Array.from(new Set(list.map((p) => p.brand))).sort()];
  },

  getBlogPosts() {
    return BLOG_POSTS;
  },
};
