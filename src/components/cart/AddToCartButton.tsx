'use client';

import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartProvider';
import type { Product } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Button
      size="lg"
      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
      onClick={() => addToCart(product)}
    >
      <ShoppingCart className="ml-2 h-5 w-5" />
      افزودن به سبد خرید
    </Button>
  );
}
