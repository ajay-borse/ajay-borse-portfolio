import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'tech', label: 'Tech Stack' },
  { id: 'education', label: 'Education' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  onNavigate,
  onOpenCommand,
  onOpenResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleGo = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E4E4DD] bg-[#FAFAF7]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleGo('hero')}
          className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-[#0B0D12] cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0B0D12] font-serif-editorial italic text-base text-[#FAFAF7]">
            A
          </span>
          <span className="hidden whitespace-nowrap sm:inline">{PROFILE.name}</span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleGo(link.id)}
                className={`relative whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0B0D12]'
                    : 'text-[#687080] hover:text-[#0B0D12]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-[#2F4BFF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[#E4E4DD] bg-white px-2.5 py-1.5 text-xs text-[#687080] transition-colors hover:border-[#0B0D12] hover:text-[#0B0D12] cursor-pointer"
          >
            <Search size={13} />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded border border-[#E4E4DD] bg-[#FAFAF7] px-1.5 py-0.5 font-mono text-[10px] text-[#0B0D12]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0B0D12] px-3.5 py-1.5 text-xs font-medium text-[#FAFAF7] transition-colors hover:bg-[#2F4BFF] cursor-pointer"
          >
            <FileText size={13} />
            <span>Resume</span>
          </button>

          {/* Mobile command icon */}
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4DD] bg-white text-[#0B0D12] sm:hidden cursor-pointer"
          >
            <Search size={16} />
          </button>

          {/* Mobile/Tablet menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4DD] bg-white text-[#0B0D12] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#E4E4DD] bg-[#FAFAF7] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleGo(link.id)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium cursor-pointer ${
                      isActive
                        ? 'bg-[#2F4BFF]/10 text-[#2F4BFF]'
                        : 'text-[#0B0D12] hover:bg-[#F2F2EC]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2F4BFF]" />}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0D12] px-4 py-2.5 text-sm font-medium text-[#FAFAF7] cursor-pointer"
              >
                <FileText size={15} />
                <span>View Resume PDF</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
