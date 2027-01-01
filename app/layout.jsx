import './globals.css';
import { AuthProvider } from '../src/context/AuthContext';
import { ThemeProvider } from '../src/context/ThemeContext';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AnimatedBackground from '../src/components/AnimatedBackground';
import WebsiteVisitTracker from '../src/components/WebsiteVisitTracker';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

// Default metadata for every page. Individual pages (notably company profiles)
// override this via their own generateMetadata — this is just the fallback.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Silver Link — SIWES Placement Made Simple',
    template: '%s | Silver Link',
  },
  description: 'Find your SIWES placement faster. Browse companies that accept SIWES students, filtered by department, location, and application status.',
  openGraph: {
    type: 'website',
    siteName: 'Silver Link',
  },
  twitter: {
    card: 'summary',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-page font-sans text-ink transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>
          <AuthProvider>
            <WebsiteVisitTracker />
            <AnimatedBackground />
            <Navbar />
            <main className="relative flex-1">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
