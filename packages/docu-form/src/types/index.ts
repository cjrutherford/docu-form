import type { ReactNode } from 'react';

// Represents an option in a select or multi-select control
interface SelectOption {
  label: string;
  value: string | number;
}

// Defines a metadata field, which is controlled by a Chip
interface MetadataField {
  id: string; // Unique identifier (e.g., 'status', 'assignee')
  label: string; // User-friendly label (e.g., 'Status')
  icon: ReactNode; // Icon to display on the chip
  type: 'toggle' | 'select' | 'multiselect' | 'array';
  options?: SelectOption[]; // Required for 'select' and 'multiselect'
}

// Defines a text field within the document
interface DocumentField {
  id: string; // Unique identifier (e.g., 'title', 'description')
  level: 'h1' | 'h2' | 'h3' | 'p'; // Document level
  placeholder: string; // Placeholder text
  // This is now an array to support multiple triggers like '@' and '#'
  mentions?: Array<{
    trigger: string; // e.g., '@' or '#'
    // Defines which metadata fields this trigger interacts with
    targetFields: Array<{
      fieldId: string; // The ID of the MetadataField
      // If true, allows updating the field's value via syntax like '@status:done'
      allowUpdate: boolean;
    }>;
  }>;
}

// The main configuration object for the entire form
interface FormSchema {
  documentFields: DocumentField[];
  metadataFields: MetadataField[];
}

export type {
    SelectOption,
    MetadataField,
    DocumentField,
    FormSchema
}