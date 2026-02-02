import type { ProductCategory } from '@/types';

// Refined category-based gradient backgrounds
export const categoryGradients: Record<ProductCategory, string> = {
  plumbing: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 50%, #1D4ED8 100%)',
  solar: 'linear-gradient(135deg, #F59E0B 0%, #F97316 50%, #EA580C 100%)',
  tools: 'linear-gradient(135deg, #6B7280 0%, #4B5563 50%, #374151 100%)',
  electrical: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 50%, #6D28D9 100%)',
  general: 'linear-gradient(135deg, #6B7280 0%, #4B5563 100%)',
};

// Refined category color schemes
export const categoryColors: Record<ProductCategory, { 
  bg: string; 
  text: string; 
  border: string; 
  light: string;
  gradient: string;
  color: string;
}> = {
  plumbing: {
    bg: 'bg-blue-500',
    text: 'text-blue-700',
    border: 'border-blue-200',
    light: 'bg-blue-50',
    gradient: 'from-blue-500 to-blue-700',
    color: '#3B82F6',
  },
  solar: {
    bg: 'bg-amber-500',
    text: 'text-amber-700',
    border: 'border-amber-200',
    light: 'bg-amber-50',
    gradient: 'from-amber-400 to-orange-600',
    color: '#F97316',
  },
  tools: {
    bg: 'bg-gray-600',
    text: 'text-gray-700',
    border: 'border-gray-200',
    light: 'bg-gray-50',
    gradient: 'from-gray-500 to-gray-700',
    color: '#6B7280',
  },
  electrical: {
    bg: 'bg-purple-500',
    text: 'text-purple-700',
    border: 'border-purple-200',
    light: 'bg-purple-50',
    gradient: 'from-purple-500 to-purple-700',
    color: '#8B5CF6',
  },
  general: {
    bg: 'bg-gray-500',
    text: 'text-gray-700',
    border: 'border-gray-200',
    light: 'bg-gray-50',
    gradient: 'from-gray-500 to-gray-700',
    color: '#6B7280',
  },
};

// Get CSS gradient for a category
export function getCategoryGradient(category: ProductCategory): string {
  return categoryGradients[category] || categoryGradients.general;
}

// Get color scheme for a category
export function getCategoryColors(category: ProductCategory) {
  return categoryColors[category] || categoryColors.general;
}

// Get category display name
export function getCategoryDisplayName(category: ProductCategory): string {
  const names: Record<ProductCategory, string> = {
    plumbing: 'Plumbing',
    solar: 'Solar Power',
    tools: 'Tools',
    electrical: 'Electrical',
    general: 'General',
  };
  return names[category] || category;
}

// Product card styles with full-bleed image
export const productCardStyles = {
  // Card takes full height with image filling it
  container: 'relative h-[400px] overflow-hidden rounded-2xl',
  // Image fills entire card
  image: 'absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110',
  // Gradient placeholder filling card
  placeholder: 'absolute inset-0 flex items-center justify-center',
  // Content overlay at bottom
  content: 'absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent',
  // Category badge top left
  categoryBadge: 'absolute top-4 left-4 z-10',
  // Stock badge top right
  stockBadge: 'absolute top-4 right-4 z-10',
};
