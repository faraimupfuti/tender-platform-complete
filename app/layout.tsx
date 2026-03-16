import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'TenderProcure - Enterprise Tender Platform',
  description: 'Connect with suppliers, manage tenders, and streamline procurement with AI-powered insights',
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');
          
          :root {
            --font-display: 'Poppins', sans-serif;
            --font-body: 'Inter', sans-serif;
          }
        `}</style>
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased">
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
          <div className="absolute inset-0 bg-grid-pattern" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 opacity-5 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-violet opacity-5 blur-3xl rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
