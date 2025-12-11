import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Layers, Circle, Cylinder } from 'lucide-react';
import type { ReactNode } from 'react';
import { AdminPanel } from '@/components/admin/AdminPanel';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

type Category = {
  name: string;
  href: string;
  icon: ReactNode;
  description: string;
};

const categories: Category[] = [
  {
    name: 'گیت',
    href: '/products/guide',
    icon: <Wrench className="h-12 w-12 text-primary" />,
    description: 'انواع گیت سوپاپ',
  },
  {
    name: 'شیم',
    href: '/products/shim',
    icon: <Layers className="h-12 w-12 text-primary" />,
    description: 'شیم‌های تنظیم دقیق',
  },
  {
    name: 'سیت',
    href: '/products/seat',
    icon: <Circle className="h-12 w-12 text-primary" />,
    description: 'سیت‌های با دوام سوپاپ',
  },
  {
    name: 'سرسیلندر',
    href: '/products/cylinder-head',
    icon: <Cylinder className="h-12 w-12 text-primary" />,
    description: 'سرسیلندرهای کامل و لخت',
  },
];

const CategoryCard = ({ category }: { category: Category }) => (
  <Link href={category.href} className="group">
    <Card className="h-full transform transition-transform duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-xl">
      <CardHeader className="flex flex-col items-center justify-center text-center p-6">
        {category.icon}
        <CardTitle className="mt-4 font-headline text-2xl">{category.name}</CardTitle>
      </CardHeader>
      <CardContent className="text-center p-6 pt-0">
        <p className="text-muted-foreground">{category.description}</p>
      </CardContent>
    </Card>
  </Link>
);

export default function Home() {
  return (
    <>
      <AdminPanel />
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <section className="text-center">
            <h1 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
              به فروشگاه <span className="text-accent">ایده ال قطعه موتور</span> خوش آمدید!
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-foreground">
              نوع قطعه مورد نظر خود را انتخاب کنید:
            </p>
          </section>

          <section className="mt-12">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <CategoryCard key={category.name} category={category} />
              ))}
            </div>
          </section>

          <section className="mt-20 rounded-lg bg-card p-8 text-center shadow-md">
            <h2 className="text-3xl font-headline font-semibold text-primary">به کمک نیاز دارید؟</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              با ما تماس بگیرید تا بهترین قطعه را برای خودروی خود پیدا کنید. کارشناسان ما آماده پاسخگویی هستند.
            </p>
            <div className="mt-6">
              <Link
                href="#footer"
                className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-lg font-medium text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                تماس با ما
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
