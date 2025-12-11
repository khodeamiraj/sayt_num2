import { products, categoryNames } from '@/lib/products';
import type { Product, ProductCategory } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { notFound } from 'next/navigation';

const ProductCard = ({ product }: { product: Product }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' ریال';
  };

  return (
    <Link href={`/products/detail/${product.id}`} className="group">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-square overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={400}
              height={400}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <CardTitle className="font-headline text-lg leading-tight">{product.name}</CardTitle>
          <p className="mt-2 text-xl font-semibold text-primary">{formatPrice(product.price)}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button variant="outline" className="w-full">
            مشاهده جزئیات
            <ArrowLeft className="mr-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = params.category as ProductCategory;
  
  if (!Object.keys(categoryNames).includes(category)) {
    notFound();
  }

  const filteredProducts = products.filter(p => p.category === category);
  const categoryTitle = categoryNames[category];

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline text-primary sm:text-4xl">
          محصولات دسته: <span className="text-accent">{categoryTitle}</span>
        </h1>
        <Button asChild variant="ghost">
            <Link href="/">
                بازگشت به صفحه اصلی
                <ArrowLeft className="mr-2 h-4 w-4"/>
            </Link>
        </Button>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
            <ShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-xl font-semibold text-gray-900">محصولی یافت نشد</h3>
            <p className="mt-1 text-sm text-gray-500">در حال حاضر محصولی در این دسته بندی وجود ندارد.</p>
        </div>
      )}
    </div>
  );
}
