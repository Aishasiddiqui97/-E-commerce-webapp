import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/Providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';

export const metadata: Metadata = {
  title: 'NexaShop — Premium E-Commerce',
  description: 'Discover premium products at NexaShop. Electronics, Fashion, Jewelry and more with unbeatable deals.',
  keywords: 'ecommerce, shopping, electronics, fashion, jewelry',
  openGraph: {
    title: 'NexaShop — Premium E-Commerce',
    description: 'Your ultimate shopping destination',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
