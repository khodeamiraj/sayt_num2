import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/context/CartProvider';
import { SidebarProvider } from '@/components/ui/sidebar';
import { FirebaseProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'فروشگاه ایده ال قطعه موتور',
  description: 'فروش آنلاین قطعات خودرو',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseProvider>
          <CartProvider>
            <SidebarProvider>
              <div className="flex min-h-screen flex-col">
                {children}
              </div>
              <Toaster />
            </SidebarProvider>
          </CartProvider>
        </FirebaseProvider>
      </body>
    </html>
  );
}
