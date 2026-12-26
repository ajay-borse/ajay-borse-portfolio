import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const RESUME_URL = PROFILE.resumeUrl;
export const RESUME_FILENAME = PROFILE.resumeFilename;

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Ajay Borse Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#0B0D12]/45 p-3 sm:p-6 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E4E4DD] bg-[#FAFAF7] product-shadow-lg"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4DD] bg-white px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#2F4BFF]/20 bg-[#2F4BFF]/10 text-[#2F4BFF]">
                  <FileText size={17} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm sm:text-base font-semibold text-[#0B0D12]">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#687080]">
                    Java Full Stack Developer · PDF · 1 Page
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] px-3 py-1.5 text-xs font-medium text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
                >
                  <ExternalLink size={13} />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0D12] px-3.5 py-1.5 text-xs font-medium text-[#FAFAF7] transition-colors hover:bg-[#2F4BFF]"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] text-[#424856] transition-colors hover:border-[#0B0D12] hover:text-[#0B0D12] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* PDF Frame */}
            <div className="relative flex-1 bg-[#F2F2EC]">
              <iframe
                src={`${RESUME_URL}#view=FitH`}
                title="Ajay Borse Resume PDF"
                className="h-full w-full border-0 bg-white"
              />
            </div>

            {/* Footer fallback */}
            <div className="flex items-center justify-between gap-3 border-t border-[#E4E4DD] bg-white px-4 py-2.5 sm:px-6 text-[11px] text-[#687080]">
              <span className="truncate font-mono text-[10px] uppercase tracking-wider">
                {RESUME_FILENAME}
              </span>
              <a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                className="shrink-0 font-medium text-[#2F4BFF] hover:underline"
              >
                Having trouble viewing? Download PDF →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
