'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartProvider';
import { ShoppingCart, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { ScrollArea } from '../ui/scroll-area';
import Link from 'next/link';
import { Badge } from '../ui/badge';

export function CartSheet() {
  const { cartItems, removeFromCart, updateQuantity, cartCount, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' ریال';
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-6 w-6" />
          {cartCount > 0 && (
            <Badge variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 rounded-full flex items-center justify-center text-xs">
              {cartCount}
            </Badge>
          )}
          <span className="sr-only">باز کردن سبد خرید</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">سبد خرید شما</SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4">
              <div className="flex flex-col gap-6 pr-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="rounded-md border object-cover"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="flex flex-col justify-between flex-grow">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                          <span>{item.quantity}</span>
                          <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                        </div>
                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeFromCart(item.id)}>
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">حذف محصول</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="flex flex-col gap-4 border-t pt-4">
              <div className="flex justify-between font-bold text-lg">
                <span>جمع کل:</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90" onClick={() => setIsCartOpen(false)}>
                <Link href="/checkout">
                  ادامه و تسویه حساب
                </Link>
              </Button>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-grow flex-col items-center justify-center gap-4 text-center">
            <ShoppingCart className="h-20 w-20 text-muted-foreground" />
            <h3 className="font-headline text-xl font-semibold">سبد خرید شما خالی است</h3>
            <p className="text-muted-foreground">محصولات مورد نظر خود را اضافه کنید.</p>
            <Button asChild onClick={() => setIsCartOpen(false)}>
              <Link href="/">بازگشت به فروشگاه</Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
