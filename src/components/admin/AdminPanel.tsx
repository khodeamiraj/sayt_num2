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
  ShieldCheck,
  LogOut,
  PanelLeft,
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
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '../ui/alert';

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

function SecurityContent({
  credentials,
  setCredentials,
}: {
  credentials: { user: string; pass: string };
  setCredentials: (creds: { user: string; pass: string }) => void;
}) {
  const [newUsername, setNewUsername] = useState(credentials.user);
  const [newPassword, setNewPassword] = useState('');
  const { toast } = useToast();

  const handleSave = () => {
    setCredentials({ user: newUsername, pass: newPassword || credentials.pass });
    setNewPassword('');
    toast({
      title: 'موفقیت',
      description: 'نام کاربری و رمز عبور با موفقیت به‌روزرسانی شد.',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>تنظیمات امنیتی</CardTitle>
        <CardDescription>
          نام کاربری و رمز عبور خود را در این بخش تغییر دهید.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username">نام کاربری جدید</Label>
          <Input
            id="username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">رمز عبور جدید</Label>
          <Input
            id="password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="برای تغییر، رمز جدید را وارد کنید"
          />
        </div>
        <Button onClick={handleSave}>ذخیره تغییرات</Button>
      </CardContent>
    </Card>
  );
}

const AdminContent = ({ activeView, credentials, setCredentials }: { activeView: string, credentials: any, setCredentials: any }) => {
  const { isMobile } = useSidebar();
  
  if (isMobile) {
    return (
      <div className="bg-muted/40 p-4 min-h-screen">
        {activeView === 'dashboard' && <DashboardContent />}
        {activeView === 'prices' && <PriceManagementContent />}
        {activeView === 'security' && <SecurityContent credentials={credentials} setCredentials={setCredentials} />}
      </div>
    );
  }

  return (
    <div className="bg-muted/40 p-4 sm:p-8 min-h-screen">
      {activeView === 'dashboard' && <DashboardContent />}
      {activeView === 'prices' && <PriceManagementContent />}
      {activeView === 'security' && <SecurityContent credentials={credentials} setCredentials={setCredentials} />}
    </div>
  );
};


export function AdminPanel() {
  const { isMobile, open, setOpen, openMobile, setOpenMobile } = useSidebar();
  const [activeView, setActiveView] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [credentials, setCredentials] = useState({ user: 'admin', pass: 'admin5561' });
  const [loginAttempt, setLoginAttempt] = useState({ user: '', pass: '' });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAttempt.user === credentials.user && loginAttempt.pass === credentials.pass) {
      setIsLoggedIn(true);
      setShowLogin(false);
      setError('');
      if(isMobile) {
        setOpenMobile(true);
      } else {
        setOpen(true);
      }
    } else {
      setError('نام کاربری یا رمز عبور اشتباه است.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    if(isMobile) {
      setOpenMobile(false);
    } else {
      setOpen(false);
    }
  }

  const handlePanelToggle = () => {
      if (!isLoggedIn) {
          setShowLogin(true);
      } else {
        if(isMobile) {
          setOpenMobile(!openMobile);
        } else {
          setOpen(!open);
        }
      }
  }

  if (showLogin && !isLoggedIn) {
    return (
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-center">ورود به پنل مدیریت</CardTitle>
            <CardDescription className="text-center">
              برای دسترسی به پنل، وارد شوید.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-user">نام کاربری</Label>
                <Input
                  id="login-user"
                  required
                  value={loginAttempt.user}
                  onChange={(e) => setLoginAttempt({ ...loginAttempt, user: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-pass">رمز عبور</Label>
                <Input
                  id="login-pass"
                  type="password"
                  required
                  value={loginAttempt.pass}
                  onChange={(e) => setLoginAttempt({ ...loginAttempt, pass: e.target.value })}
                />
              </div>
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <Button type="submit" className="w-full">
                ورود
              </Button>
              <Button type="button" variant="outline" className="w-full" onClick={() => setShowLogin(false)}>
                انصراف
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  const AdminSidebarContent = (
      <>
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
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={activeView === 'security'}
                onClick={() => setActiveView('security')}
                tooltip="تنظیمات امنیتی"
              >
                <ShieldCheck />
                <span>امنیت</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
         <SidebarHeader className="border-t">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={handleLogout} tooltip="خروج">
                <LogOut />
                <span>خروج</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
      </>
  );

  return (
    <>
      <Button onClick={handlePanelToggle} size="icon" variant="ghost" className="relative">
         {isLoggedIn ? <PanelLeft className="h-6 w-6" /> : <Settings className="h-6 w-6" />}
      </Button>
      {isLoggedIn && (
        <Sidebar 
          side="left" 
          collapsible={isMobile ? "offcanvas" : "icon"} 
          variant="floating"
        >
          {AdminSidebarContent}
        </Sidebar>
      )}

      {isLoggedIn && open && !isMobile && (
         <main
            className={`fixed inset-0 z-30 transition-all duration-300 ease-in-out ${
            open ? 'mr-0 md:mr-[18rem]' : 'mr-0 md:mr-16'
            } flex-grow`}
        >
          <AdminContent activeView={activeView} credentials={credentials} setCredentials={setCredentials} />
        </main>
      )}
      
      {isLoggedIn && isMobile && openMobile && (
         <div className="fixed inset-0 z-40 bg-background overflow-y-auto">
             <AdminContent activeView={activeView} credentials={credentials} setCredentials={setCredentials} />
         </div>
      )}
    </>
  );
}

    