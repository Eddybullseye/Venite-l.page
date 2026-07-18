import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import ApplyModal from '@/components/ApplyModal';
import LoadingAnimation from '@/components/LoadingAnimation';

// Load Poppins font with all required weights
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Venite University | Inspiring Innovation & Leadership',
  description: 'Venite University is a premier higher education institution dedicated to academic excellence, leadership development, and fostering modern global innovators.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="bg-slate-50 text-slate-900 font-sans antialiased min-h-screen flex flex-col overflow-x-hidden" suppressHydrationWarning>
        <AppProvider>
          {/* Immersive Loading Screen */}
          <LoadingAnimation />

          {/* Sticky Navigation Bar */}
          <Navbar />

          {/* Core Page Content */}
          <main className="flex-grow pt-0">
            {children}
          </main>

          {/* Shared Application Footer */}
          <Footer />

          {/* Scroll to Top floating controls */}
          <ScrollToTop />

          {/* Admission Application Portal Modal */}
          <ApplyModal />
        </AppProvider>
      </body>
    </html>
  );
}
