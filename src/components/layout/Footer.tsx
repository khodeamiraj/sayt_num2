import { Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="footer" className="bg-gray-800 text-gray-200">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
          <div className="md:col-span-1">
            <h3 className="text-xl font-headline font-semibold text-white">
              ارتباط با ما
            </h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-center md:justify-start">
                <Phone className="ml-2 h-5 w-5 text-accent" />
                <span>۰۹۱۲۳۴۵۶۷۹۶</span>
              </div>
              <div className="flex items-center justify-center md:justify-start">
                <MapPin className="ml-2 h-5 w-5 text-accent" />
                <span>کرج، چهارباغ</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
             <h3 className="text-xl font-headline font-semibold text-white">
              درباره ما
            </h3>
            <p className="mt-4 text-gray-400">
              فروشگاه ایده ال قطعه موتور با سال‌ها تجربه در زمینه تامین و توزیع قطعات یدکی خودرو، با افتخار بهترین و باکیفیت‌ترین محصولات را با ضمانت اصالت کالا به شما عزیزان ارائه می‌دهد. کلیه محصولات co.M.G.I با ۱ سال یا ۱۰۰/۰۰۰ کیلومتر گارانتی عرضه می‌گردد.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} فروشگاه ایده ال قطعه موتور. تمام حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
