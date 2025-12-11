import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AddToCartButton } from '@/components/cart/AddToCartButton';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' ریال';
  };

  const details = [
    { label: 'کد محصول', value: product.code },
    { label: 'قطر خارجی', value: product.outerDiameter },
    { label: 'قطر داخلی', value: product.innerDiameter },
    { label: 'ارتفاع', value: product.height },
    { label: 'تعداد در بسته', value: product.quantityPerSet },
  ].filter(detail => detail.value);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Button asChild variant="ghost">
          <Link href={`/products/${product.category}`}>
            <ArrowLeft className="ml-2 h-4 w-4" />
            بازگشت به لیست محصولات
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
        <div className="flex items-center justify-center">
          <Card className="overflow-hidden shadow-xl">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={500}
              height={500}
              className="object-cover"
              data-ai-hint={product.imageHint}
            />
          </Card>
        </div>

        <div className="flex flex-col justify-center">
          <Badge variant="secondary" className="w-fit">
            {product.category === 'seat' ? 'سیت' : product.category === 'guide' ? 'گیت' : product.category === 'shim' ? 'شیم' : 'سرسیلندر'}
          </Badge>
          <h1 className="mt-4 font-headline text-3xl font-bold text-primary md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          
          <div className="mt-6">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-headline text-lg font-semibold mb-2">مشخصات فنی</h3>
                <Table>
                  <TableBody>
                    {details.map(detail => (
                      <TableRow key={detail.label}>
                        <TableCell className="font-medium">{detail.label}</TableCell>
                        <TableCell>{detail.value}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-8">
            <p className="text-3xl font-bold text-accent">{formatPrice(product.price)}</p>
            <div className="mt-6">
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
