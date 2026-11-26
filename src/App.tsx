import { Toaster } from 'react-hot-toast';
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';

import Navigation from './components/Navigation';
import Footer from './components/Footer';
import TealBorderDivider from './components/TealBorderDivider';
import Modals from './components/Modals';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

// Static imports for core and management routes for instant zero-latency navigation
import Home from './pages/Home';
import ManagementApp from './pages/ManagementApp';
import Login from './pages/Login';

// Lazy-load secondary public informational routes
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const Donate = lazy(() => import('./pages/Donate'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const LibraryLogin = lazy(() => import('./pages/LibraryLogin'));
const LibraryDashboard = lazy(() => import('./pages/LibraryDashboard'));
const VCardLogin = lazy(() => import('./pages/VCardLogin'));
const DigitalSignature = lazy(() => import('./pages/DigitalSignature'));
const POSPlaceholder = lazy(() => import('./pages/POSPlaceholder'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Volunteer = lazy(() => import('./pages/Volunteer'));
const Ambassador = lazy(() => import('./pages/Ambassador'));
const Partner = lazy(() => import('./pages/Partner'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PublicProfile = lazy(() => import('./pages/PublicProfile'));
const Products = lazy(() => import('./pages/Products'));
const OurMission = lazy(() => import('./pages/OurMission'));
const Checkout = lazy(() => import('./pages/Checkout'));

const PUBLIC_WEBSITE_ROUTES = new Set([
  '/',
  '/products',
  '/checkout',
  '/our-mission',
  '/mission',
  '/services',
  '/about',
  '/contact',
  '/donate',
  '/volunteer',
  '/ambassador',
  '/partner',
  '/privacy',
  '/terms',
]);

function isPublicWebsiteRoute(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return PUBLIC_WEBSITE_ROUTES.has(normalized) || normalized.startsWith('/profile/');
}

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
      <div className="w-8 h-8 border-3 border-[#8A302B]/20 border-t-[#8A302B] rounded-full animate-spin"></div>
      <span className="text-xs font-medium text-[#8A302B]/60 tracking-wider uppercase">Loading...</span>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isLoginPage = location.pathname.includes('/login') || 
                      location.pathname.includes('/portal') || 
                      location.pathname.includes('/management') || 
                      location.pathname === '/pos' || 
                      location.pathname === '/signature';
  const hideFooter = location.pathname.includes('/login') || 
                     location.pathname.includes('/portal') || 
                     location.pathname.includes('/dashboard') || 
                     location.pathname.includes('/management');
  const showPreFooterBorder = !hideFooter && isPublicWebsiteRoute(location.pathname);
  
  return (
    <div className={`bg-white min-h-screen selection:bg-[#8A302B] selection:text-white dark:bg-white dark:text-[#8A302B] font-sans transition-colors duration-300 ${isLoginPage ? "h-screen overflow-hidden" : ""}`}>
      <Navigation />
      <main className={!isLoginPage ? "pt-[80px]" : "pt-[80px]"}>
        {children}
      </main>
      {showPreFooterBorder && <TealBorderDivider />}
      {!hideFooter && <Footer />}
      <ScrollToTop />
      <Modals />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/our-mission" element={<OurMission />} />
        <Route path="/mission" element={<Navigate to="/our-mission" replace />} />
        {/* <Route path="/election" element={<ElectionPage />} /> */}
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/ambassador" element={<Ambassador />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/portal" element={<ManagementApp />} />
        <Route path="/portal/*" element={<ManagementApp />} />
        <Route path="/login" element={<Navigate to="/portal" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/library/login" element={<LibraryLogin />} />
        <Route path="/library/dashboard" element={<LibraryDashboard />} />
        <Route path="/vcard/login" element={<VCardLogin />} />
        <Route path="/signature" element={<DigitalSignature />} />
        <Route path="/pos" element={<POSPlaceholder />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/profile/:id" element={<PublicProfile />} />
        <Route path="/management" element={<Navigate to="/portal" replace />} />
        <Route path="/management/*" element={<Navigate to="/portal" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <BrowserRouter>
              <Layout>
                <ErrorBoundary>
                  <AppRoutes />
                </ErrorBoundary>
              </Layout>
            </BrowserRouter>
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
