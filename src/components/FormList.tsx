import React from 'react';
import { Plus, FileText, Eye, Trash2, CreditCard as Edit } from 'lucide-react';
import { Form } from '../types';
import { useApp } from '../contexts/AppContext';
import { useTranslation } from '../i18n/translations';
import { Button } from './Button';
import { Card } from './Card';

interface FormListProps {
  forms: Form[];
  onCreateForm: () => void;
  onEditForm: (form: Form) => void;
  onViewForm: (form: Form) => void;
  onDeleteForm: (formId: string) => void;
  onViewSubmissions: (formId: string) => void;
}

export const FormList: React.FC<FormListProps> = ({
  forms,
  onCreateForm,
  onEditForm,
  onViewForm,
  onDeleteForm,
  onViewSubmissions,
}) => {
  const { language } = useApp();
  const t = useTranslation(language);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(language === 'en' ? 'en-US' : 'id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('myForms')}</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {forms.length} {forms.length === 1 ? 'form' : 'forms'}
          </p>
        </div>
        <Button onClick={onCreateForm} className="flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>{t('createForm')}</span>
        </Button>
      </div>

      {forms.length === 0 ? (
        <Card className="p-12 text-center">
          <FileText className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">{t('noForms')}</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <Card key={form.id} hover className="p-6 flex flex-col">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white line-clamp-2">
                    {form.title || t('formTitle')}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      form.isPublished
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {form.isPublished ? t('published') : t('draft')}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {form.description || t('formDescription')}
                </p>

                <div className="flex items-center text-xs text-gray-500 dark:text-gray-500 space-x-4 mb-4">
                  <span>{form.fields.length} fields</span>
                  <span>•</span>
                  <span>{formatDate(form.updatedAt)}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onEditForm(form)}
                  className="flex-1 flex items-center justify-center space-x-1"
                >
                  <Edit className="w-4 h-4" />
                  <span>{t('edit')}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewForm(form)}
                  className="flex items-center justify-center"
                >
                  <Eye className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(t('confirmDelete'))) {
                      onDeleteForm(form.id);
                    }
                  }}
                  className="flex items-center justify-center text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
