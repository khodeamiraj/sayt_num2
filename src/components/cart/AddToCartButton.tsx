'use client';

import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartProvider';
import type { Product } from '@/lib/types';
import { ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function AddToCartButton({ product }: { product: Product }) {
  const { cartItems, addToCart, updateQuantity, setIsCartOpen } = useCart();

  const itemInCart = cartItems.find(item => item.id === product.id);

  if (itemInCart) {
    return (
      <div className="space-y-4">
        <p className="text-center font-semibold text-green-600">این محصول در سبد شماست</p>
        <div className="flex items-center justify-center gap-4">
          <Button size="icon" variant="outline" onClick={() => updateQuantity(product.id, itemInCart.quantity + 1)}>
            <Plus className="h-4 w-4" />
          </Button>
          <span className="text-xl font-bold">{itemInCart.quantity}</span>
          <Button size="icon" variant="outline" onClick={() => updateQuantity(product.id, itemInCart.quantity - 1)}>
            <Minus className="h-4 w-4" />
          </Button>
        </div>
        <Button asChild size="lg" className="w-full">
            <Link href="/checkout">
              <ArrowLeft className="ml-2 h-5 w-5" />
              تکمیل خرید
            </Link>
        </Button>
        <Button size="lg" variant="outline" className="w-full" onClick={() => setIsCartOpen(true)}>
          مشاهده سبد خرید
        </Button>
      </div>
    );
  }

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
