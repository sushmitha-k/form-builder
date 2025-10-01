export type FieldType = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';

export type FieldSize = 'sm' | 'md' | 'lg';
export type FieldStyle = 'default' | 'rounded' | 'pill';

export interface FieldCustomization {
  size?: FieldSize;
  style?: FieldStyle;
  labelColor?: string;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
}

export interface FormField {
  id: string;
  fieldType: FieldType;
  label: string;
  placeholder?: string;
  isRequired: boolean;
  options?: string[];
  orderIndex: number;
  customization?: FieldCustomization;
}

export interface Form {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FormSubmission {
  id: string;
  formId: string;
  data: Record<string, any>;
  submittedAt: string;
}

export type Language = 'en' | 'id';

export type Theme = 'light' | 'dark';
