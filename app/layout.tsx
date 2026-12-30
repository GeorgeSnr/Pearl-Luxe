import './globals.css';
import './premium.css';
import './carousel.css';
import './layout-fixes.css';
import './visibility-fixes.css';
import './carousel-polish.css';
import './contrast-tune.css';
import './video-showcase.css';
import './landing-extensions.css';
import './blacklane.css';
import './marketing-pages.css';
import type { Metadata } from 'next';
import WhatsAppButton from './components/WhatsAppButton';

export const metadata: Metadata = { title: 'Pearl Luxe | Chauffeur & Boat Hire Uganda', description: 'Premium road and water journeys across Uganda.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
