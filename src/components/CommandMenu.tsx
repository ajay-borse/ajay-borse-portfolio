import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  FileText,
  Download,
  Copy,
  Github,
  Linkedin,
  BookOpen,
  Layers,
  GraduationCap,
  Cpu,
  User,
  Award,
  Mail,
  Home,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Actions' | 'Social';
  label: string;
  hint?: string;
  icon: typeof Home;
  action: () => void;
}

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

export function CommandMenu({
  open,
  onClose,
  onNavigate,
  onOpenResume,
}: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(
    () => [
      { id: 'nav-hero', group: 'Navigation', label: 'Hero / Top', icon: Home, action: () => onNavigate('hero') },
      { id: 'nav-about', group: 'Navigation', label: 'About & Story', icon: User, action: () => onNavigate('about') },
      { id: 'nav-projects', group: 'Navigation', label: 'Projects Showcase', icon: Layers, action: () => onNavigate('projects') },
      { id: 'nav-tech', group: 'Navigation', label: 'Tech Stack Graph', icon: Cpu, action: () => onNavigate('tech') },
      { id: 'nav-edu', group: 'Navigation', label: 'Education', icon: GraduationCap, action: () => onNavigate('education') },
      { id: 'nav-time', group: 'Navigation', label: 'Certifications & Achievements', icon: Award, action: () => onNavigate('timeline') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', icon: Mail, action: () => onNavigate('contact') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects' as const,
        label: p.title,
        hint: p.duration,
        icon: Layers,
        action: () => onNavigate(`project-${p.id}`),
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume Preview',
        hint: 'PDF Modal',
        icon: FileText,
        action: () => onOpenResume(),
      },
      {
        id: 'act-download',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: PROFILE.resumeFilename,
        icon: Download,
        action: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = PROFILE.resumeFilename;
          link.click();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'soc-linkedin',
        group: 'Social',
        label: 'LinkedIn',
        hint: 'Open profile',
        icon: Linkedin,
        action: () => window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'soc-github',
        group: 'Social',
        label: 'GitHub',
        hint: 'Open profile',
        icon: Github,
        action: () => window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'soc-substack',
        group: 'Social',
        label: 'Substack',
        hint: 'Open profile',
        icon: BookOpen,
        action: () => window.open(PROFILE.socials.substack, '_blank', 'noopener,noreferrer'),
      },
    ],
    [onNavigate, onOpenResume, copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => inputRef.current?.focus(), 30);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        if (filtered[selectedIndex].id !== 'act-copy-email') {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, filtered, selectedIndex, onClose]);

  const groups = ['Navigation', 'Projects', 'Actions', 'Social'] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-[#0B0D12]/35 px-4 pt-[12vh] backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E4E4DD] bg-[#FAFAF7] product-shadow-lg"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-[#E4E4DD] bg-white px-4 py-3.5">
              <Search size={17} className="shrink-0 text-[#687080]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, resume, or link..."
                className="w-full bg-transparent text-sm text-[#0B0D12] placeholder-[#687080] focus:outline-none"
              />
              <kbd className="rounded border border-[#E4E4DD] bg-[#FAFAF7] px-1.5 py-0.5 font-mono text-[10px] text-[#687080]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[#687080]">
                  No matches found for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (!groupItems.length) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 pb-1 pt-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#687080]">
                        {group}
                      </p>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isSelected = globalIdx === selectedIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={() => {
                              item.action();
                              if (item.id !== 'act-copy-email') {
                                onClose();
                              }
                            }}
                            className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#2F4BFF] text-white'
                                : 'text-[#0B0D12] hover:bg-[#F2F2EC]'
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Icon
                                size={15}
                                className={isSelected ? 'text-white' : 'text-[#687080]'}
                              />
                              <span className="truncate font-medium">{item.label}</span>
                            </span>
                            <span className="flex shrink-0 items-center gap-2">
                              {item.hint && (
                                <span
                                  className={`hidden sm:inline font-mono text-[10px] ${
                                    isSelected ? 'text-white/80' : 'text-[#687080]'
                                  }`}
                                >
                                  {item.hint}
                                </span>
                              )}
                              <ArrowRight
                                size={13}
                                className={isSelected ? 'text-white' : 'text-[#A0A6B2]'}
                              />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-[#E4E4DD] bg-white px-4 py-2 font-mono text-[10px] text-[#687080]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>Ctrl / Cmd + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
