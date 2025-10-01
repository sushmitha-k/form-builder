import React from 'react';
import { Palette } from 'lucide-react';
import { FieldCustomization, FieldSize, FieldStyle } from '../types';
import { useApp } from '../contexts/AppContext';
import { useTranslation } from '../i18n/translations';
import { Select } from './Select';

interface FieldCustomizerProps {
  customization: FieldCustomization;
  onChange: (customization: FieldCustomization) => void;
}

export const FieldCustomizer: React.FC<FieldCustomizerProps> = ({ customization, onChange }) => {
  const { language } = useApp();
  const t = useTranslation(language);

  const sizeOptions = [
    { value: 'sm', label: 'Small' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Large' },
  ];

  const styleOptions = [
    { value: 'default', label: 'Default' },
    { value: 'rounded', label: 'Rounded' },
    { value: 'pill', label: 'Pill' },
  ];

  const colorPresets = [
    { name: 'Blue', value: '#1c398e' },
    { name: 'Green', value: '#0d542b' },
    { name: 'Purple', value: '#59168b' },
    { name: 'Red', value: '#82181a' },
    { name: 'Cyan', value: '#005f78' },
    { name: 'Gray', value: '#314158' },
  ];

  return (
    <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium">
        <Palette className="w-4 h-4" />
        <span>Customize Field</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Size"
          value={customization.size || 'md'}
          onChange={(e) => onChange({ ...customization, size: e.target.value as FieldSize })}
          options={sizeOptions}
        />

        <Select
          label="Style"
          value={customization.style || 'default'}
          onChange={(e) => onChange({ ...customization, style: e.target.value as FieldStyle })}
          options={styleOptions}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Label Color
        </label>
        <div className="flex flex-wrap gap-2">
          {colorPresets.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => onChange({ ...customization, labelColor: color.value })}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                customization.labelColor === color.value
                  ? 'border-gray-900 dark:border-white scale-110'
                  : 'border-gray-300 dark:border-gray-600 hover:scale-105'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Border Color
        </label>
        <div className="flex flex-wrap gap-2">
          {colorPresets.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => onChange({ ...customization, borderColor: color.value })}
              className={`w-8 h-8 rounded border-2 transition-all ${
                customization.borderColor === color.value
                  ? 'border-gray-900 dark:border-white scale-110'
                  : 'border-gray-300 dark:border-gray-600 hover:scale-105'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
