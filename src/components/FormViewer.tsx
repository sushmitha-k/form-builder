import React, { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Form } from '../types';
import { useApp } from '../contexts/AppContext';
import { useTranslation } from '../i18n/translations';
import { Button } from './Button';
import { CustomInput } from './CustomInput';
import { CustomSelect } from './CustomSelect';
import { CustomTextarea } from './CustomTextarea';
import { Card } from './Card';

interface FormViewerProps {
  form: Form;
  onBack: () => void;
  onSubmit: (formId: string, data: Record<string, any>) => void;
}

export const FormViewer: React.FC<FormViewerProps> = ({ form, onBack, onSubmit }) => {
  const { language } = useApp();
  const t = useTranslation(language);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (fieldId: string, value: any) => {
    setFormData({ ...formData, [fieldId]: value });
    if (errors[fieldId]) {
      setErrors({ ...errors, [fieldId]: '' });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    form.fields.forEach((field) => {
      if (field.isRequired && !formData[field.id]) {
        newErrors[field.id] = t('fillRequired');
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(form.id, formData);
      setSubmitted(true);
      setFormData({});
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const renderField = (field: any) => {
    const commonProps = {
      label: field.label + (field.isRequired ? ' *' : ''),
      error: errors[field.id],
      customization: field.customization,
    };

    const labelStyle: React.CSSProperties = {
      ...(field.customization?.labelColor && { color: field.customization.labelColor }),
    };

    switch (field.fieldType) {
      case 'text':
        return (
          <CustomInput
            {...commonProps}
            type="text"
            value={formData[field.id] || ''}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
          />
        );

      case 'email':
        return (
          <CustomInput
            {...commonProps}
            type="email"
            value={formData[field.id] || ''}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
          />
        );

      case 'number':
        return (
          <CustomInput
            {...commonProps}
            type="number"
            value={formData[field.id] || ''}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
          />
        );

      case 'date':
        return (
          <CustomInput
            {...commonProps}
            type="date"
            value={formData[field.id] || ''}
            onChange={(e) => handleChange(field.id, e.target.value)}
          />
        );

      case 'textarea':
        return (
          <CustomTextarea
            {...commonProps}
            value={formData[field.id] || ''}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
          />
        );

      case 'select':
        return (
          <CustomSelect
            {...commonProps}
            value={formData[field.id] || ''}
            onChange={(e) => handleChange(field.id, e.target.value)}
            options={[
              { value: '', label: field.placeholder || `Select ${field.label}` },
              ...(field.options || []).map((opt: string) => ({ value: opt, label: opt })),
            ]}
          />
        );

      case 'radio':
        return (
          <div>
            <label className="block text-sm font-semibold mb-2 transition-colors" style={labelStyle}>
              {field.label}
              {field.isRequired && ' *'}
            </label>
            <div className="space-y-3">
              {(field.options || []).map((option: string) => (
                <label key={option} className="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="radio"
                    name={field.id}
                    value={option}
                    checked={formData[field.id] === option}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="w-5 h-5 text-teal-600 border-gray-300 focus:ring-teal-600 transition-all"
                  />
                  <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{option}</span>
                </label>
              ))}
            </div>
            {errors[field.id] && (
              <p className="mt-1.5 text-sm text-red-600 dark:text-red-400 font-medium">{errors[field.id]}</p>
            )}
          </div>
        );

      case 'checkbox':
        return (
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={formData[field.id] || false}
              onChange={(e) => handleChange(field.id, e.target.checked)}
              className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-teal-600 transition-all"
            />
            <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors font-medium" style={labelStyle}>
              {field.label}
              {field.isRequired && ' *'}
            </span>
          </label>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2 mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>{t('back')}</span>
      </Button>

      <Card className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{form.title}</h1>
          {form.description && (
            <p className="text-gray-600 dark:text-gray-400">{form.description}</p>
          )}
        </div>

        {submitted && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-green-800 dark:text-green-200 font-medium">{t('formSubmitted')}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {form.fields
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map((field) => (
              <div key={field.id}>{renderField(field)}</div>
            ))}

          <div className="pt-4">
            <Button type="submit" className="w-full flex items-center justify-center space-x-2">
              <Send className="w-4 h-4" />
              <span>{t('submitForm')}</span>
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
