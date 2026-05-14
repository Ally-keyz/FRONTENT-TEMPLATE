/**
 * Table.jsx
 * Reusable, accessible data table with optional loading skeleton.
 *
 * Usage:
 *   <Table
 *     columns={[
 *       { key: 'name',  label: 'Name',    render: (v) => <b>{v}</b> },
 *       { key: 'email', label: 'Email' },
 *       { key: 'actions', label: '', render: (_, row) => <Button size="sm">Edit</Button> },
 *     ]}
 *     data={employees}
 *     rowKey="_id"
 *     loading={false}
 *     emptyMessage="No employees found"
 *   />
 */

import React from 'react';

/**
 * @param {{
 *   columns: Array<{ key: string, label: string, render?: (value: any, row: any) => React.ReactNode, align?: 'left'|'center'|'right' }>,
 *   data: object[],
 *   rowKey?: string,
 *   loading?: boolean,
 *   emptyMessage?: string,
 *   className?: string,
 *   maxHeight?: string,
 * }} props
 */
export default function Table({
  columns,
  data = [],
  rowKey = 'id',
  loading = false,
  emptyMessage = 'No data found',
  className = '',
  maxHeight = '360px',
}) {
  const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' };

  return (
    <div
      className={`w-full overflow-auto rounded-xl border border-gray-200 ${className}`}
      style={{ maxHeight }}
    >
      <table className="w-full min-w-max">
        <thead className="sticky top-0 z-10">
          <tr className="bg-gray-50 border-b border-gray-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap ${ALIGN[col.align ?? 'left']}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    <div className="h-3 bg-gray-100 rounded-full animate-pulse" style={{ width: `${60 + (i * 13 + col.key.length * 7) % 30}%` }} />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-[13px] text-gray-400">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr
                key={row[rowKey] ?? rowIdx}
                className="hover:bg-gray-50 transition-colors duration-100"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-3 text-[12px] text-gray-600 font-medium whitespace-nowrap ${ALIGN[col.align ?? 'left']}`}
                  >
                    {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}