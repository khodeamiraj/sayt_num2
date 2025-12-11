'use client';

import { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LineChart,
  ShoppingCart,
  Settings,
  Users,
  DollarSign,
} from 'lucide-react';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Input } from '../ui/input';
import { products as initialProducts } from '@/lib/products';
import type { Product } from '@/lib/types';
import { Badge } from '../ui/badge';

const orders = [
  { id: 'ORD001', customer: 'علی احمدی', total: 1200000, status: 'تکمیل شده' },
  { id: 'ORD002', customer: 'زهرا حسینی', total: 850000, status: 'در حال پردازش' },
  { id: 'ORD003', customer: 'محمد رضایی', total: 2300000, status: 'ارسال شده' },
  { id: 'ORD004', customer: 'فاطمه کریمی', total: 450000, status: 'تکمیل شده' },
];

function DashboardContent() {
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">مجموع درآمد</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">۴۵,۲۳۱,۸۹۰ ریال</div>
            <p className="text-xs text-muted-foreground">
              +۲۰.۱٪ نسبت به ماه گذشته
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">سفارشات جدید</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+۱۲۵</div>
            <p className="text-xs text-muted-foreground">
              +۱۱.۵٪ نسبت به هفته گذشته
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">بازدیدکنندگان</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">۱۲,۳۴۵</div>
            <p className="text-xs text-muted-foreground">
              +۵.۲٪ نسبت به روز گذشته
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>آخرین سفارشات</CardTitle>
          <CardDescription>
            لیست ۵ سفارش آخر ثبت شده در فروشگاه.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>کد سفارش</TableHead>
                <TableHead>مشتری</TableHead>
                <TableHead>مبلغ کل</TableHead>
                <TableHead>وضعیت</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.slice(0, 5).map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>
                    {new Intl.NumberFormat('fa-IR').format(order.total)} ریال
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === 'تکمیل شده'
                          ? 'default'
                          : order.status === 'در حال پردازش'
                          ? 'secondary'
                          : 'outline'
                      }
                      className="bg-green-100 text-green-800"
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function PriceManagementContent() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editablePrices, setEditablePrices] = useState<Record<string, string>>({});

  const handlePriceChange = (id: string, value: string) => {
    setEditablePrices(prev => ({ ...prev, [id]: value }));
  };

  const handlePriceSave = (id: string) => {
    const newPrice = parseFloat(editablePrices[id]);
    if (!isNaN(newPrice)) {
      setProducts(prevProducts =>
        prevProducts.map(p => (p.id === id ? { ...p, price: newPrice } : p))
      );
      const { [id]: _, ...rest } = editablePrices;
      setEditablePrices(rest);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>مدیریت قیمت محصولات</CardTitle>
        <CardDescription>
          در این بخش می‌توانید قیمت محصولات فروشگاه را ویرایش کنید.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>نام محصول</TableHead>
                <TableHead>قیمت فعلی (ریال)</TableHead>
                <TableHead>قیمت جدید</TableHead>
                <TableHead>عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map(product => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{formatPrice(product.price)}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={editablePrices[product.id] ?? ''}
                      onChange={(e) => handlePriceChange(product.id, e.target.value)}
                      className="w-40"
                      placeholder="قیمت جدید را وارد کنید"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      onClick={() => handlePriceSave(product.id)}
                      disabled={!editablePrices[product.id]}
                    >
                      ذخیره
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export function AdminPanel() {
  const { isMobile, open, setOpen } = useSidebar();
  const [activeView, setActiveView] = useState('dashboard');
  
  if (isMobile) return null;

  return (
    <>
      <div className="fixed top-4 left-4 z-50">
        <Button onClick={() => setOpen(!open)} size="icon" variant="outline">
          <Settings className="h-5 w-5" />
        </Button>
      </div>
      <Sidebar side="left" collapsible="icon" variant="floating">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <SidebarTrigger className="text-foreground" />
            <h2 className="text-lg font-semibold text-foreground">
              پنل مدیریت
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={activeView === 'dashboard'}
                onClick={() => setActiveView('dashboard')}
                tooltip="آمار سفارش‌ها"
              >
                <LineChart />
                <span>آمار سفارش‌ها</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={activeView === 'prices'}
                onClick={() => setActiveView('prices')}
                tooltip="تغییر قیمت‌ها"
              >
                <DollarSign />
                <span>تغییر قیمت‌ها</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>

      <main
        className={`transition-all duration-300 ease-in-out ${
          open ? 'mr-0 md:mr-[18rem]' : 'mr-0 md:mr-16'
        } flex-grow`}
      >
        <div
          className={`bg-muted/40 p-8 min-h-screen ${open ? '' : 'hidden'}`}
        >
          {activeView === 'dashboard' && <DashboardContent />}
          {activeView === 'prices' && <PriceManagementContent />}
        </div>
      </main>
    </>
  );
}
