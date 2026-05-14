/**
 * FormField.jsx
 * Reusable labeled input, select, or textarea with error state.
 *
 * Usage:
 *   <FormField label="Email" required error={errors.email}>
 *     <FormField.Input type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
 *   </FormField>
 *
 *   <FormField label="Department" required>
 *     <FormField.Select value={dept} onChange={setDept} options={depts} />
 *   </FormField>
 */

import React from 'react';

const INPUT_BASE =
  'w-full px-3 py-2 text-[13px] font-medium text-gray-700 bg-white ' +
  'border border-gray-300 rounded-lg transition-colors duration-150 ' +
  'placeholder:text-gray-400 focus:outline-none focus:border-gray-600 ' +
  'focus:ring-1 focus:ring-black/30 disabled:bg-gray-50 disabled:text-gray-400';

/**
 * Wrapper that renders the label + error message.
 */
export default function FormField({ label, required = false, error, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-[12px] font-semibold text-gray-600 select-none">
          {label}
          {required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-[11px] text-red-500 font-medium">{error}</p>}
    </div>
  );
}

/**
 * <FormField.Input /> – wraps a standard <input>.
 * `onChange` can receive either a ChangeEvent or a string value for convenience.
 */
FormField.Input = function FieldInput({ onChange, className = '', ...props }) {
  return (
    <input
      className={`${INPUT_BASE} ${className}`}
      onChange={(e) => onChange?.(e.target.value, e)}
      {...props}
    />
  );
};

/**
 * <FormField.Select /> – dropdown backed by an options array.
 * @param {{ options: Array<{ value: string, label: string }> | string[] }} props
 */
FormField.Select = function FieldSelect({ value, onChange, options = [], placeholder, className = '', ...props }) {
  const normalised = options.map((o) =>
    typeof o === 'string' ? { value: o, label: o } : o
  );

  return (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value, e)}
      className={`${INPUT_BASE} ${className}`}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {normalised.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
};

/**
 * <FormField.Textarea />
 */
FormField.Textarea = function FieldTextarea({ onChange, className = '', ...props }) {
  return (
    <textarea
      rows={3}
      className={`${INPUT_BASE} resize-none ${className}`}
      onChange={(e) => onChange?.(e.target.value, e)}
      {...props}
    />
  );
};