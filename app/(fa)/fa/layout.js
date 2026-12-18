import { Vazirmatn } from 'next/font/google';
import '../../globals.css';
import { site } from '@/lib/site';

const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-body' });

export const metadata = { metadataBase: new URL(site.url) };

export default function PersianLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="fa"><main>{children}</main></body>
    </html>
  );
}
