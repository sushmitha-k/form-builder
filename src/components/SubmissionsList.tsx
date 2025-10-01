import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { FormSubmission, Form } from '../types';
import { useApp } from '../contexts/AppContext';
import { useTranslation } from '../i18n/translations';
import { Button } from './Button';
import { Card } from './Card';

interface SubmissionsListProps {
  form: Form;
  submissions: FormSubmission[];
  onBack: () => void;
}

export const SubmissionsList: React.FC<SubmissionsListProps> = ({ form, submissions, onBack }) => {
  const { language } = useApp();
  const t = useTranslation(language);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString(language === 'en' ? 'en-US' : 'id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2 mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>{t('back')}</span>
      </Button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('submissions')}</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {form.title} - {submissions.length} {submissions.length === 1 ? 'submission' : 'submissions'}
        </p>
      </div>

      {submissions.length === 0 ? (
        <Card className="p-12 text-center">
          <FileText className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">{t('noSubmissions')}</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {submissions.map((submission) => (
            <Card key={submission.id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {t('submittedAt')}: {formatDate(submission.submittedAt)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(submission.data).map(([fieldId, value]) => {
                  const field = form.fields.find((f) => f.id === fieldId);
                  if (!field) return null;

                  return (
                    <div key={fieldId} className="border-l-2 border-teal-600 pl-4">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        {field.label}
                      </p>
                      <p className="text-gray-900 dark:text-white">
                        {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value || '-'}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
