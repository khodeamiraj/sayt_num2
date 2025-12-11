import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { CartSheet } from '@/components/cart/CartSheet';

export function Header() {
  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-2xl font-headline font-bold text-primary">
          فروشگاه ایده ال قطعه موتور
        </Link>
        <nav>
          <CartSheet />
        </nav>
      </div>
    </header>
  );
}
