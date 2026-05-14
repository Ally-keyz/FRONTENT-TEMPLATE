/**
 * Button.jsx
 * Reusable button with variants, sizes, loading state, and icon support.
 *
 * Usage:
 *   <Button>Save</Button>
 *   <Button variant="danger" size="sm" loading={saving}>Delete</Button>
 *   <Button variant="ghost" icon={<PlusIcon />}>Add</Button>
 *   <Button variant="outline">Cancel</Button>
 */

import React from 'react';
import { Loader2 } from 'lucide-react';

const BASE =
  'inline-flex items-center justify-center gap-2 font-medium rounded-lg ' +
  'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ' +
  'disabled:opacity-50 disabled:cursor-not-allowed select-none';

const VARIANTS = {
  primary:
    'bg-[#008A75] text-white hover:bg-[#006d5e] focus:ring-[#008A75] active:scale-[0.98]',
      dark:
    'bg-black text-white hover:bg-gray-900 focus:ring-[#008A75] active:scale-[0.98]',
  danger:
    'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400 active:scale-[0.98]',
  outline:
    'border border-gray-300 text-gray-600 bg-white hover:bg-gray-50 focus:ring-gray-300 active:scale-[0.98]',
  ghost:
    'text-gray-600 hover:bg-gray-100 focus:ring-gray-200 active:scale-[0.98]',
  success:
    'bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-400 active:scale-[0.98]',
};

const SIZES = {
  xs: 'text-[11px] px-2.5 py-1',
  sm: 'text-[12px] px-3 py-1.5',
  md: 'text-[13px] px-4 py-2',
  lg: 'text-[14px] px-5 py-2.5',
};

/**
 * @param {{
 *   variant?: 'primary'|'danger'|'outline'|'ghost'|'success',
 *   size?: 'xs'|'sm'|'md'|'lg',
 *   loading?: boolean,
 *   icon?: React.ReactNode,
 *   iconRight?: React.ReactNode,
 *   fullWidth?: boolean,
 *   className?: string,
 * } & React.ButtonHTMLAttributes<HTMLButtonElement>} props
 */
export default function Button({
  children,
  variant = 'dark',
  size    = 'md',
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  className = '',
  disabled,
  ...rest
}) {
  return (
    <button
      className={`${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : icon ? (
        <span className="w-4 h-4 flex-shrink-0">{icon}</span>
      ) : null}
      {children}
      {!loading && iconRight && <span className="w-4 h-4 flex-shrink-0">{iconRight}</span>}
    </button>
  );
}