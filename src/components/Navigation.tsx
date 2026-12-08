import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCampaignsOpen, setIsCampaignsOpen] = useState(false);
  const [isMobileCampaignsOpen, setIsMobileCampaignsOpen] = useState(true);
  const { isAuthenticated, user, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const location = useLocation();
  const dropdownTimeoutRef = useRef<number | null>(null);

  const isCampaignsActive = location.pathname.startsWith('/campaigns');

  const getFirstName = (u: any) => {
    if (!u) return 'Dashboard';
    if (u.first_name && typeof u.first_name === 'string' && u.first_name.trim()) {
      return u.first_name.trim();
    }
    const raw = u.name || u.fullName || '';
    if (typeof raw === 'string' && raw.trim()) {
      return raw.trim().split(/\s+/)[0];
    }
    return 'Dashboard';
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCampaignsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsCampaignsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCampaignsEnter = () => {
    if (dropdownTimeoutRef.current !== null) {
      window.clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setIsCampaignsOpen(true);
  };

  const handleCampaignsLeave = () => {
    dropdownTimeoutRef.current = window.setTimeout(() => {
      setIsCampaignsOpen(false);
    }, 120);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[999] px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex items-center justify-between bg-white shadow-xs border-b border-[#004B36]/5">
      <Link
        to="/"
        onClick={() => {
          try {
            sessionStorage.removeItem('espa_restore_target');
            sessionStorage.removeItem('espa_last_section');
            sessionStorage.removeItem('espa_last_section_/');
            sessionStorage.removeItem('espa_scroll_/');
          } catch (e) {
            // Ignore sessionStorage errors
          }
          window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        }}
        className="flex items-center z-50 relative shrink-0"
        aria-label="ESPA Foundation Home"
      >
        <svg className="h-8 sm:h-9 w-auto text-[#004B36]" viewBox="0 0 668 77" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.912 24.84V33.928H29.568V42.376H14.912V52.232H31.488V61H3.968V16.072H31.488V24.84H14.912ZM54.849 61.448C51.5637 61.448 48.6197 60.9147 46.017 59.848C43.4143 58.7813 41.3237 57.2027 39.745 55.112C38.209 53.0213 37.3983 50.504 37.313 47.56H48.961C49.1317 49.224 49.7077 50.504 50.689 51.4C51.6703 52.2533 52.9503 52.68 54.529 52.68C56.1503 52.68 57.4303 52.3173 58.369 51.592C59.3077 50.824 59.777 49.7787 59.777 48.456C59.777 47.3467 59.393 46.4293 58.625 45.704C57.8997 44.9787 56.9823 44.3813 55.873 43.912C54.8063 43.4427 53.2703 42.9093 51.265 42.312C48.3637 41.416 45.9957 40.52 44.161 39.624C42.3263 38.728 40.7477 37.4053 39.425 35.656C38.1023 33.9067 37.441 31.624 37.441 28.808C37.441 24.6267 38.9557 21.3627 41.985 19.016C45.0143 16.6267 48.961 15.432 53.825 15.432C58.7743 15.432 62.7637 16.6267 65.793 19.016C68.8223 21.3627 70.4437 24.648 70.657 28.872H58.817C58.7317 27.4213 58.1983 26.2907 57.217 25.48C56.2357 24.6267 54.977 24.2 53.441 24.2C52.1183 24.2 51.0517 24.5627 50.241 25.288C49.4303 25.9707 49.025 26.9733 49.025 28.296C49.025 29.7467 49.7077 30.8773 51.073 31.688C52.4383 32.4987 54.5717 33.3733 57.473 34.312C60.3743 35.2933 62.721 36.232 64.513 37.128C66.3477 38.024 67.9263 39.3253 69.249 41.032C70.5717 42.7387 71.233 44.936 71.233 47.624C71.233 50.184 70.5717 52.5093 69.249 54.6C67.969 56.6907 66.0917 58.3547 63.617 59.592C61.1423 60.8293 58.2197 61.448 54.849 61.448ZM112.208 30.536C112.208 33.1387 111.611 35.528 110.416 37.704C109.221 39.8373 107.387 41.5653 104.912 42.888C102.437 44.2107 99.3653 44.872 95.696 44.872H88.912V61H77.968V16.072H95.696C99.28 16.072 102.309 16.6907 104.784 17.928C107.259 19.1653 109.115 20.872 110.352 23.048C111.589 25.224 112.208 27.72 112.208 30.536ZM94.864 36.168C96.9547 36.168 98.512 35.6773 99.536 34.696C100.56 33.7147 101.072 32.328 101.072 30.536C101.072 28.744 100.56 27.3573 99.536 26.376C98.512 25.3947 96.9547 24.904 94.864 24.904H88.912V36.168H94.864ZM145.874 53.064H129.106L126.418 61H114.962L131.218 16.072H143.89L160.146 61H148.562L145.874 53.064ZM143.058 44.616L137.49 28.168L131.986 44.616H143.058ZM210.332 16.392V21.128H190.94V36.168H206.684V40.904H190.94V61H185.116V16.392H210.332ZM232.662 61.576C229.376 61.576 226.39 60.8293 223.702 59.336C221.056 57.8427 218.966 55.7307 217.43 53C215.936 50.2267 215.19 47.0267 215.19 43.4C215.19 39.816 215.958 36.6587 217.494 33.928C219.072 31.1547 221.206 29.0427 223.894 27.592C226.582 26.0987 229.59 25.352 232.918 25.352C236.246 25.352 239.254 26.0987 241.942 27.592C244.63 29.0427 246.742 31.1333 248.278 33.864C249.856 36.5947 250.646 39.7733 250.646 43.4C250.646 47.0267 249.835 50.2267 248.214 53C246.635 55.7307 244.48 57.8427 241.75 59.336C239.019 60.8293 235.99 61.576 232.662 61.576ZM232.662 56.456C234.752 56.456 236.715 55.9653 238.55 54.984C240.384 54.0027 241.856 52.5307 242.966 50.568C244.118 48.6053 244.694 46.216 244.694 43.4C244.694 40.584 244.139 38.1947 243.03 36.232C241.92 34.2693 240.47 32.8187 238.678 31.88C236.886 30.8987 234.944 30.408 232.854 30.408C230.72 30.408 228.758 30.8987 226.966 31.88C225.216 32.8187 223.808 34.2693 222.742 36.232C221.675 38.1947 221.142 40.584 221.142 43.4C221.142 46.2587 221.654 48.6693 222.678 50.632C223.744 52.5947 225.152 54.0667 226.902 55.048C228.651 55.9867 230.571 56.456 232.662 56.456ZM289.407 25.928V61H283.583V55.816C282.474 57.608 280.916 59.016 278.911 60.04C276.948 61.0213 274.772 61.512 272.383 61.512C269.652 61.512 267.199 60.9573 265.023 59.848C262.847 58.696 261.119 56.9893 259.839 54.728C258.602 52.4667 257.983 49.7147 257.983 46.472V25.928H263.743V45.704C263.743 49.16 264.618 51.8267 266.367 53.704C268.116 55.5387 270.506 56.456 273.535 56.456C276.65 56.456 279.103 55.496 280.895 53.576C282.687 51.656 283.583 48.8613 283.583 45.192V25.928H289.407ZM316.329 25.288C320.595 25.288 324.051 26.5893 326.697 29.192C329.342 31.752 330.665 35.464 330.665 40.328V61H324.905V41.16C324.905 37.6613 324.03 34.9947 322.281 33.16C320.531 31.2827 318.142 30.344 315.113 30.344C312.041 30.344 309.587 31.304 307.753 33.224C305.961 35.144 305.065 37.9387 305.065 41.608V61H299.241V25.928H305.065V30.92C306.217 29.128 307.774 27.7413 309.737 26.76C311.742 25.7787 313.939 25.288 316.329 25.288ZM338.002 43.336C338.002 39.752 338.727 36.616 340.178 33.928C341.629 31.1973 343.613 29.0853 346.13 27.592C348.69 26.0987 351.549 25.352 354.706 25.352C357.437 25.352 359.975 25.992 362.322 27.272C364.669 28.5093 366.461 30.152 367.698 32.2V13.64H373.586V61H367.698V54.408C366.546 56.4987 364.839 58.2267 362.578 59.592C360.317 60.9147 357.671 61.576 354.642 61.576C351.527 61.576 348.69 60.808 346.13 59.272C343.613 57.736 341.629 55.5813 340.178 52.808C338.727 50.0347 338.002 46.8773 338.002 43.336ZM367.698 43.4C367.698 40.7547 367.165 38.4507 366.098 36.488C365.031 34.5253 363.581 33.032 361.746 32.008C359.954 30.9413 357.97 30.408 355.794 30.408C353.618 30.408 351.634 30.92 349.842 31.944C348.05 32.968 346.621 34.4613 345.554 36.424C344.487 38.3867 343.954 40.6907 343.954 43.336C343.954 46.024 344.487 48.3707 345.554 50.376C346.621 52.3387 348.05 53.8533 349.842 54.92C351.634 55.944 353.618 56.456 355.794 56.456C357.97 56.456 359.954 55.944 361.746 54.92C363.581 53.8533 365.031 52.3387 366.098 50.376C367.165 48.3707 367.698 46.0453 367.698 43.4ZM381.252 43.336C381.252 39.752 381.977 36.616 383.428 33.928C384.879 31.1973 386.863 29.0853 389.38 27.592C391.94 26.0987 394.777 25.352 397.892 25.352C400.964 25.352 403.631 26.0133 405.892 27.336C408.153 28.6587 409.839 30.3227 410.948 32.328V25.928H416.836V61H410.948V54.472C409.796 56.52 408.068 58.2267 405.764 59.592C403.503 60.9147 400.857 61.576 397.828 61.576C394.713 61.576 391.897 60.808 389.38 59.272C386.863 57.736 384.879 55.5813 383.428 52.808C381.977 50.0347 381.252 46.8773 381.252 43.336ZM410.948 43.4C410.948 40.7547 410.415 38.4507 409.348 36.488C408.281 34.5253 406.831 33.032 404.996 32.008C403.204 30.9413 401.22 30.408 399.044 30.408C396.868 30.408 394.884 30.92 393.092 31.944C391.3 32.968 389.871 34.4613 388.804 36.424C387.737 38.3867 387.204 40.6907 387.204 43.336C387.204 46.024 387.737 48.3707 388.804 50.376C389.871 52.3387 391.3 53.8533 393.092 54.92C394.884 55.944 396.868 56.456 399.044 56.456C401.22 56.456 403.204 55.944 404.996 54.92C406.831 53.8533 408.281 52.3387 409.348 50.376C410.415 48.3707 410.948 46.0453 410.948 43.4ZM433.782 30.728V51.4C433.782 53.1067 434.145 54.3227 434.87 55.048C435.595 55.7307 436.854 56.072 438.646 56.072H442.934V61H437.686C434.443 61 432.011 60.2533 430.39 58.76C428.769 57.2667 427.958 54.8133 427.958 51.4V30.728H423.414V25.928H427.958V17.096H433.782V25.928H442.934V30.728H433.782ZM452.999 20.232C451.889 20.232 450.951 19.848 450.183 19.08C449.415 18.312 449.031 17.3733 449.031 16.264C449.031 15.1547 449.415 14.216 450.183 13.448C450.951 12.68 451.889 12.296 452.999 12.296C454.065 12.296 454.961 12.68 455.687 13.448C456.455 14.216 456.839 15.1547 456.839 16.264C456.839 17.3733 456.455 18.312 455.687 19.08C454.961 19.848 454.065 20.232 452.999 20.232ZM455.815 25.928V61H449.991V25.928H455.815ZM481.037 61.576C477.751 61.576 474.765 60.8293 472.077 59.336C469.431 57.8427 467.341 55.7307 465.805 53C464.311 50.2267 463.565 47.0267 463.565 43.4C463.565 39.816 464.333 36.6587 465.869 33.928C467.447 31.1547 469.581 29.0427 472.269 27.592C474.957 26.0987 477.965 25.352 481.293 25.352C484.621 25.352 487.629 26.0987 490.317 27.592C493.005 29.0427 495.117 31.1333 496.653 33.864C498.231 36.5947 499.021 39.7733 499.021 43.4C499.021 47.0267 498.21 50.2267 496.589 53C495.01 55.7307 492.855 57.8427 490.125 59.336C487.394 60.8293 484.365 61.576 481.037 61.576ZM481.037 56.456C483.127 56.456 485.09 55.9653 486.925 54.984C488.759 54.0027 490.231 52.5307 491.341 50.568C492.493 48.6053 493.069 46.216 493.069 43.4C493.069 40.584 492.514 38.1947 491.405 36.232C490.295 34.2693 488.845 32.8187 487.053 31.88C485.261 30.8987 483.319 30.408 481.229 30.408C479.095 30.408 477.133 30.8987 475.341 31.88C473.591 32.8187 472.183 34.2693 471.117 36.232C470.05 38.1947 469.517 40.584 469.517 43.4C469.517 46.2587 470.029 48.6693 471.053 50.632C472.119 52.5947 473.527 54.0667 475.277 55.048C477.026 55.9867 478.946 56.456 481.037 56.456ZM523.766 25.288C528.033 25.288 531.489 26.5893 534.134 29.192C536.779 31.752 538.102 35.464 538.102 40.328V61H532.342V41.16C532.342 37.6613 531.467 34.9947 529.718 33.16C527.969 31.2827 525.579 30.344 522.55 30.344C519.478 30.344 517.025 31.304 515.19 33.224C513.398 35.144 512.502 37.9387 512.502 41.608V61H506.678V25.928H512.502V30.92C513.654 29.128 515.211 27.7413 517.174 26.76C519.179 25.7787 521.377 25.288 523.766 25.288Z" fill="currentColor"/>
        </svg>
      </Link>

      <div className="flex items-center gap-3 sm:gap-4 md:gap-8">
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium tracking-wide">
          {/* Campaigns Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleCampaignsEnter}
            onMouseLeave={handleCampaignsLeave}
          >
            <button
              type="button"
              onClick={() => setIsCampaignsOpen((prev) => !prev)}
              aria-expanded={isCampaignsOpen}
              aria-haspopup="true"
              className={`text-sm font-medium transition-colors flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 cursor-pointer ${
                isCampaignsActive
                  ? 'text-[#004B36] underline underline-offset-8 decoration-2'
                  : 'text-[#004B36] hover:text-[#004B36]/60'
              }`}
            >
              <span>Campaigns</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${isCampaignsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isCampaignsOpen && (
              <div
                onMouseEnter={handleCampaignsEnter}
                onMouseLeave={handleCampaignsLeave}
                className="absolute left-0 top-full pt-2 w-60 z-[1000]"
              >
                <div className="bg-white rounded-2xl border border-[#004B36]/12 shadow-lg p-1.5 flex flex-col gap-0.5">
                  <a
                    href="https://library.espafoundation.social/"
                    onClick={() => setIsCampaignsOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#004B36] hover:bg-[#EBF5F1] hover:text-[#00281c] transition-colors whitespace-nowrap"
                  >
                    ESPA Library
                  </a>
                  <Link
                    to="/campaigns/heritage-to-opportunities"
                    onClick={() => setIsCampaignsOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#004B36] hover:bg-[#EBF5F1] hover:text-[#00281c] transition-colors whitespace-nowrap"
                  >
                    Heritage to Opportunities
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/our-mission"
            className={`text-sm font-medium transition-colors flex items-center gap-1 py-2 whitespace-nowrap shrink-0 ${
              location.pathname === '/our-mission'
                ? 'text-[#004B36] underline underline-offset-8 decoration-2'
                : 'text-[#004B36] hover:text-[#004B36]/60'
            }`}
          >
            Our Mission
          </Link>

          <Link
            to="/about"
            className={`text-sm font-medium transition-colors flex items-center gap-1 py-2 whitespace-nowrap shrink-0 ${
              location.pathname === '/about'
                ? 'text-[#004B36] underline underline-offset-8 decoration-2'
                : 'text-[#004B36] hover:text-[#004B36]/60'
            }`}
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors flex items-center gap-1 py-2 whitespace-nowrap shrink-0 ${
              location.pathname === '/contact'
                ? 'text-[#004B36] underline underline-offset-8 decoration-2'
                : 'text-[#004B36] hover:text-[#004B36]/60'
            }`}
          >
            Contact Us
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {totalItemsCount > 0 && (
            <Link
              to="/checkout"
              aria-label={`View cart with ${totalItemsCount} items`}
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#004B36] hover:text-[#00281c] px-2.5 py-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <ShoppingBag size={17} />
              <span className="tabular-nums">Cart ({totalItemsCount})</span>
            </Link>
          )}
          <Link
            to="/donate"
            className="hidden md:flex text-sm font-medium tracking-wide text-white bg-[#004B36] border border-[#004B36] px-5 py-2.5 rounded-full hover:bg-white hover:text-[#004B36] hover:border-[#004B36] transition-all items-center gap-2 whitespace-nowrap shrink-0"
          >
            Donate
          </Link>
          {isAuthenticated ? (
            <Link
              to={user?.role?.includes('library') ? '/library/dashboard' : '/portal'}
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.localStorage.setItem('espa_activeTab', JSON.stringify('dashboard'));
                  window.localStorage.removeItem('ain_activeTab');
                }
              }}
              className="hidden md:flex text-sm font-medium tracking-wide text-[#004B36] bg-white border border-[#004B36] px-5 py-2.5 rounded-full hover:bg-[#004B36] hover:text-white hover:border-[#004B36] transition-all items-center gap-2"
            >
              {getFirstName(user)}
            </Link>
          ) : (
            <Link
              to="/portal"
              className="hidden md:flex text-sm font-medium tracking-wide text-[#004B36] bg-white border border-[#004B36] px-5 py-2.5 rounded-full hover:bg-[#004B36] hover:text-white hover:border-[#004B36] transition-all items-center gap-2"
            >
              Login
            </Link>
          )}
          <button
            className="md:hidden p-2 rounded-full transition-colors text-[#004B36] hover:bg-[#004B36]/5 touch-manipulation cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} color="#004B36" /> : <Menu size={24} color="#004B36" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-[65px] bg-black/20 z-[998] md:hidden backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 bg-white border-b border-[#004B36]/10 shadow-xl flex flex-col py-5 px-6 gap-4 md:hidden z-[999] animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2">
              <Link
                to="/donate"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium text-white bg-[#004B36] border border-[#004B36] px-4 py-3 rounded-full hover:bg-white hover:text-[#004B36] hover:border-[#004B36] transition-all text-center mb-2 block touch-manipulation"
              >
                Donate
              </Link>
              {isAuthenticated ? (
                <div className="flex flex-col gap-2">
                  <Link
                    to={user?.role?.includes('library') ? '/library/dashboard' : '/portal'}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (typeof window !== 'undefined') {
                        window.localStorage.setItem('espa_activeTab', JSON.stringify('dashboard'));
                        window.localStorage.removeItem('ain_activeTab');
                      }
                    }}
                    className="text-sm font-medium text-[#004B36] bg-white border border-[#004B36] px-4 py-3 rounded-full hover:bg-[#004B36] hover:text-white hover:border-[#004B36] transition-all text-center touch-manipulation"
                  >
                    {getFirstName(user)}
                  </Link>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      logout();
                    }}
                    className="text-sm font-medium text-red-600 bg-red-50 px-4 py-3 rounded-full hover:bg-red-100 transition-colors text-center touch-manipulation"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <Link
                  to="/portal"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium text-[#004B36] bg-white border border-[#004B36] px-4 py-3 rounded-full hover:bg-[#004B36] hover:text-white hover:border-[#004B36] transition-all text-center mb-2 touch-manipulation"
                >
                  Login
                </Link>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-3 border-t border-stone-100">
              {totalItemsCount > 0 && (
                <Link
                  to="/checkout"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-[#004B36] hover:text-[#004B36]/80 transition-colors py-1 inline-flex items-center gap-2"
                >
                  <ShoppingBag size={16} />
                  <span className="tabular-nums">Cart ({totalItemsCount})</span>
                </Link>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => setIsMobileCampaignsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-sm font-bold text-[#004B36] py-1 cursor-pointer"
                >
                  <span>Campaigns</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${isMobileCampaignsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isMobileCampaignsOpen && (
                  <div className="pl-3 mt-1 border-l-2 border-[#004B36]/15 flex flex-col gap-2">
                    <a
                      href="https://library.espafoundation.social/"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm font-medium text-[#004B36]/85 hover:text-[#004B36] py-1"
                    >
                      ESPA Library
                    </a>
                    <Link
                      to="/campaigns/heritage-to-opportunities"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm font-medium text-[#004B36]/85 hover:text-[#004B36] py-1"
                    >
                      Heritage to Opportunities
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/our-mission"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium text-[#004B36] hover:text-[#004B36]/80 transition-colors font-bold py-1"
              >
                Our Mission
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium text-[#004B36] hover:text-[#004B36]/80 transition-colors font-bold py-1"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium text-[#004B36] hover:text-[#004B36]/80 transition-colors font-bold py-1"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
