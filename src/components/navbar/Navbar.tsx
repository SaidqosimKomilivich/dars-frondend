import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';

import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { SearchButton } from './SearchButton';
import { SearchModal } from './SearchModal';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  siteName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ siteName = "TarbiyaHub" }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Ctrl + K / Cmd + K keyboard shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-18 sm:h-20 bg-white/75 dark:bg-[#09090B]/75 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs dark:shadow-slate-950/40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* 1. LEFT ZONE: Logo & Brand */}
          <div className="flex items-center">
            <Logo brandName={siteName} />
          </div>

          {/* 2. CENTER ZONE: Navigation (3 Links only) */}
          <NavLinks />

          {/* 3. RIGHT ZONE: Search & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <SearchButton onClick={() => setSearchOpen(true)} />
            <ThemeToggle />
          </div>

          {/* Mobile Right Controls: Search button + Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all cursor-pointer"
              aria-label="Qidiruv"
            >
              <SearchButton onClick={() => setSearchOpen(true)} />
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all focus:outline-none cursor-pointer"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Command Palette Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />
    </>
  );
};
