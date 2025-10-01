import React from 'react';
import { FieldCustomization } from '../types';

interface CustomSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  customization?: FieldCustomization;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  error,
  options,
  customization,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg',
  };

  const styleClasses = {
    default: 'rounded',
    rounded: 'rounded-lg',
    pill: 'rounded-full',
  };

  const size = customization?.size || 'md';
  const style = customization?.style || 'rounded';

  const selectStyle: React.CSSProperties = {
    ...(customization?.borderColor && { borderColor: customization.borderColor }),
    ...(customization?.backgroundColor && { backgroundColor: customization.backgroundColor }),
    ...(customization?.textColor && { color: customization.textColor }),
  };

  const labelStyle: React.CSSProperties = {
    ...(customization?.labelColor && { color: customization.labelColor }),
  };

  return (
    <div className="w-full">
      {label && (
        <label
          className="block text-sm font-semibold mb-2 transition-colors"
          style={labelStyle}
        >
          {label}
        </label>
      )}
      <select
        className={`w-full ${sizeClasses[size]} ${styleClasses[style]} border-2
          focus:ring-2 focus:ring-offset-2 focus:border-transparent
          bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
          transition-all duration-200 ${error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} ${className}`}
        style={!error ? selectStyle : undefined}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>}
    </div>
  );
};
