import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, GripVertical, Save, ChevronDown, ChevronUp } from 'lucide-react';
import { Form, FormField, FieldType } from '../types';
import { useApp } from '../contexts/AppContext';
import { useTranslation } from '../i18n/translations';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';
import { Textarea } from './Textarea';
import { Card } from './Card';
import { FieldCustomizer } from './FieldCustomizer';

interface FormBuilderProps {
  form?: Form;
  onSave: (form: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export const FormBuilder: React.FC<FormBuilderProps> = ({ form, onSave, onCancel }) => {
  const { language } = useApp();
  const t = useTranslation(language);

  const [title, setTitle] = useState(form?.title || '');
  const [description, setDescription] = useState(form?.description || '');
  const [fields, setFields] = useState<FormField[]>(form?.fields || []);
  const [isPublished, setIsPublished] = useState(form?.isPublished || false);

  const fieldTypes: { value: FieldType; label: string }[] = [
    { value: 'text', label: t('text') },
    { value: 'email', label: t('email') },
    { value: 'number', label: t('number') },
    { value: 'textarea', label: t('textarea') },
    { value: 'select', label: t('select') },
    { value: 'radio', label: t('radio') },
    { value: 'checkbox', label: t('checkbox') },
    { value: 'date', label: t('date') },
  ];

  const [expandedFields, setExpandedFields] = useState<Record<string, boolean>>({});

  const toggleFieldExpanded = (fieldId: string) => {
    setExpandedFields((prev) => ({ ...prev, [fieldId]: !prev[fieldId] }));
  };

  const addField = () => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      fieldType: 'text',
      label: '',
      placeholder: '',
      isRequired: false,
      options: [],
      orderIndex: fields.length,
      customization: {
        size: 'md',
        style: 'rounded',
        labelColor: '#00786f',
        borderColor: '#009689',
      },
    };
    setFields([...fields, newField]);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((field) => (field.id === id ? { ...field, ...updates } : field)));
  };

  const deleteField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id));
  };

  const moveField = (index: number, direction: 'up' | 'down') => {
    const newFields = [...fields];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex >= 0 && targetIndex < newFields.length) {
      [newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]];
      newFields.forEach((field, idx) => {
        field.orderIndex = idx;
      });
      setFields(newFields);
    }
  };

  const handleSave = () => {
    onSave({
      title,
      description,
      fields: fields.map((f, idx) => ({ ...f, orderIndex: idx })),
      isPublished,
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="flex items-center space-x-2 mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span>{t('back')}</span>
        </Button>

        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {form ? t('editForm') : t('createForm')}
          </h2>
          <div className="flex items-center space-x-3">
            <Button
              variant="secondary"
              onClick={() => setIsPublished(!isPublished)}
            >
              {isPublished ? t('unpublish') : t('publish')}
            </Button>
            <Button onClick={handleSave} className="flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>{t('save')}</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <Card className="p-6">
          <div className="space-y-4">
            <Input
              label={t('formTitle')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('enterTitle')}
            />
            <Textarea
              label={t('formDescription')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('enterDescription')}
            />
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Fields ({fields.length})
          </h3>
          <Button onClick={addField} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>{t('addField')}</span>
          </Button>
        </div>

        {fields.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-gray-600 dark:text-gray-400">{t('noFields')}</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {fields.map((field, index) => (
              <Card key={field.id} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex flex-col space-y-2 mt-8">
                    <button
                      onClick={() => moveField(index, 'up')}
                      disabled={index === 0}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <GripVertical className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Select
                        label={t('fieldType')}
                        value={field.fieldType}
                        onChange={(e) => updateField(field.id, { fieldType: e.target.value as FieldType })}
                        options={fieldTypes}
                      />
                      <Input
                        label={t('fieldLabel')}
                        value={field.label}
                        onChange={(e) => updateField(field.id, { label: e.target.value })}
                        placeholder={t('enterLabel')}
                      />
                    </div>

                    <Input
                      label={t('placeholder')}
                      value={field.placeholder || ''}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      placeholder={t('enterPlaceholder')}
                    />

                    {(field.fieldType === 'select' || field.fieldType === 'radio') && (
                      <Input
                        label={t('options')}
                        value={field.options?.join(', ') || ''}
                        onChange={(e) =>
                          updateField(field.id, {
                            options: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        placeholder={t('enterOptions')}
                      />
                    )}

                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={field.isRequired}
                        onChange={(e) => updateField(field.id, { isRequired: e.target.checked })}
                        className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{t('required')}</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => toggleFieldExpanded(field.id)}
                      className="flex items-center space-x-2 text-sm text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 mt-2"
                    >
                      {expandedFields[field.id] ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          <span>Hide Customization</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          <span>Customize Field</span>
                        </>
                      )}
                    </button>

                    {expandedFields[field.id] && (
                      <FieldCustomizer
                        customization={field.customization || {}}
                        onChange={(customization) => updateField(field.id, { customization })}
                      />
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteField(field.id)}
                    className="text-red-600 hover:text-red-700 mt-6"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
