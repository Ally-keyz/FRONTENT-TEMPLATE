/**
 * Card.jsx
 * Simple container card with optional title, subtitle, and action slot.
 *
 * Usage:
 *   <Card title="Total Employees" subtitle="Active records">
 *     <h2 className="text-5xl font-bold">42</h2>
 *   </Card>
 *
 *   <StatCard label="Average Salary" value="$3,200" icon={<DollarSign />} trend="+4%" />
 */

import React from 'react';

/**
 * Generic card wrapper.
 */
export function Card({ title, subtitle, action, children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-5 ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between mb-4">
          <div>
            {title && <h3 className="text-[13px] font-semibold text-gray-700">{title}</h3>}
            {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * Stat card — displays a single KPI with optional icon and trend badge.
 *
 * @param {{
 *   label: string,
 *   value: string | number,
 *   icon?: React.ReactNode,
 *   trend?: string,
 *   trendUp?: boolean,
 *   loading?: boolean,
 *   className?: string,
 * }} props
 */
export function StatCard({ label, value, trend, trendUp = true, loading = false, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide">{label}</span>
      </div>
      {loading ? (
        <div className="h-8 w-24 bg-gray-100 rounded-lg animate-pulse" />
      ) : (
        <span className="text-[32px] font-bold text-gray-800 leading-none">{value ?? '—'}</span>
      )}
      {trend && (
        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full w-fit ${
            trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'
          }`}
        >
          {trend}
        </span>
      )}
    </div>
  );
}