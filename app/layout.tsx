// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  title: 'Ponies & Pilates India — Mahalaxmi Racecourse, Mumbai',
  description: "Mumbai's most extraordinary wellness experience — Pilates with horses at Mahalaxmi Racecourse.",
  keywords: ['Pilates Mumbai', 'Mahalaxmi Racecourse', 'outdoor wellness', 'horse pilates'],
  openGraph: {
    title: 'Ponies & Pilates India',
    description: 'Where Wellness Meets Equestrian Elegance — Mahalaxmi Racecourse, Mumbai',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
