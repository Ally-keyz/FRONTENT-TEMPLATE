/**
 * Modal.jsx
 * Accessible, animated modal dialog with backdrop.
 *
 * Usage:
 *   <Modal open={open} onClose={() => setOpen(false)} title="Edit Employee" size="md">
 *     <p>Modal body</p>
 *     <Modal.Footer>
 *       <Button variant="outline" onClick={onClose}>Cancel</Button>
 *       <Button onClick={handleSave}>Save</Button>
 *     </Modal.Footer>
 *   </Modal>
 */

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const SIZES = {
  sm:  'max-w-sm',
  md:  'max-w-md',
  lg:  'max-w-lg',
  xl:  'max-w-xl',
  '2xl': 'max-w-2xl',
};

/**
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 *   title?: string,
 *   size?: 'sm'|'md'|'lg'|'xl'|'2xl',
 *   children: React.ReactNode,
 *   className?: string,
 * }} props
 */
export default function Modal({ open, onClose, title, size = 'md', children, className = '' }) {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`relative bg-white rounded-2xl shadow-xl w-full ${SIZES[size] ?? SIZES.md} ${className} animate-in`}
        style={{ animation: 'modalIn 0.18s ease' }}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-[14px] font-semibold text-gray-800">{title}</h2>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="px-5 py-4">{children}</div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.96) translateY(6px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
      `}</style>
    </div>
  );
}

/** Convenience footer slot */
Modal.Footer = function ModalFooter({ children }) {
  return (
    <div className="flex justify-end gap-2 pt-3 mt-2 border-t border-gray-100">
      {children}
    </div>
  );
};