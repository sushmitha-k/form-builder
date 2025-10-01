import { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import { Header } from './components/Header';
import { FormList } from './components/FormList';
import { FormBuilder } from './components/FormBuilder';
import { FormViewer } from './components/FormViewer';
import { SubmissionsList } from './components/SubmissionsList';
import { Form, FormSubmission } from './types';
import { demoForm } from './data/demoForm';

type View = 'list' | 'create' | 'edit' | 'view' | 'submissions';

function App() {
  const [view, setView] = useState<View>('view');
  const [forms, setForms] = useState<Form[]>([demoForm]);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [selectedForm, setSelectedForm] = useState<Form | null>(demoForm);

  const handleCreateForm = () => {
    setSelectedForm(null);
    setView('create');
  };

  const handleEditForm = (form: Form) => {
    setSelectedForm(form);
    setView('edit');
  };

  const handleViewForm = (form: Form) => {
    setSelectedForm(form);
    setView('view');
  };

  const handleViewSubmissions = (formId: string) => {
    const form = forms.find((f) => f.id === formId);
    if (form) {
      setSelectedForm(form);
      setView('submissions');
    }
  };

  const handleSaveForm = (formData: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();

    if (selectedForm) {
      const updatedForm: Form = {
        ...selectedForm,
        ...formData,
        updatedAt: now,
      };
      setForms(forms.map((f) => (f.id === selectedForm.id ? updatedForm : f)));
    } else {
      const newForm: Form = {
        id: `form-${Date.now()}`,
        ...formData,
        createdAt: now,
        updatedAt: now,
      };
      setForms([...forms, newForm]);
    }

    setView('list');
    setSelectedForm(null);
  };

  const handleDeleteForm = (formId: string) => {
    setForms(forms.filter((f) => f.id !== formId));
    setSubmissions(submissions.filter((s) => s.formId !== formId));
  };

  const handleSubmitForm = (formId: string, data: Record<string, any>) => {
    const newSubmission: FormSubmission = {
      id: `submission-${Date.now()}`,
      formId,
      data,
      submittedAt: new Date().toISOString(),
    };
    setSubmissions([...submissions, newSubmission]);
  };

  const handleBack = () => {
    setView('list');
    setSelectedForm(null);
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <Header />

        {view === 'list' && (
          <FormList
            forms={forms}
            onCreateForm={handleCreateForm}
            onEditForm={handleEditForm}
            onViewForm={handleViewForm}
            onDeleteForm={handleDeleteForm}
            onViewSubmissions={handleViewSubmissions}
          />
        )}

        {(view === 'create' || view === 'edit') && (
          <FormBuilder
            form={selectedForm || undefined}
            onSave={handleSaveForm}
            onCancel={handleBack}
          />
        )}

        {view === 'view' && selectedForm && (
          <FormViewer
            form={selectedForm}
            onBack={handleBack}
            onSubmit={handleSubmitForm}
          />
        )}

        {view === 'submissions' && selectedForm && (
          <SubmissionsList
            form={selectedForm}
            submissions={submissions.filter((s) => s.formId === selectedForm.id)}
            onBack={handleBack}
          />
        )}
      </div>
    </AppProvider>
  );
}

export default App;
