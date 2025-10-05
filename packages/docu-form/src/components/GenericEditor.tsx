import { useState, useEffect } from 'react';
import { type FormSchema } from '../types';
import { ChipBar } from './ChipBar';
import { TiptapInput } from './TiptapInput';

export type GenericEditorProps = {
  schema: FormSchema;
  initialData?: Record<string, any>;
  onDataChange?: (data: Record<string, any>) => void;
  style?: React.CSSProperties;
  className?: string;
};

export const GenericEditor = ({ schema, initialData = {}, onDataChange, style, className }: GenericEditorProps) => {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    onDataChange?.(data);
  }, [data, onDataChange]);

  const handleUpdate = (fieldId: string, newValue: any) => {
    setData(prevData => ({
      ...prevData,
      [fieldId]: newValue,
    }));
  };

  return (
    <div style={style} className={className}>
      {/* Render the document fields */}
      <div className="p-8 flex flex-col gap-6">
        {schema.documentFields.map(field => (
          <TiptapInput 
            key={field.id}
            level={field.level}
            placeholder={field.placeholder}
            content={data[field.id] || ''}
            onChange={(newContent) => handleUpdate(field.id, newContent)}
            mentionConfig={field.mentions}
            metadataFields={schema.metadataFields}
            onMetadataUpdate={handleUpdate}
          />
        ))}
      </div>

      {/* Render the metadata chip bar */}
      {schema.metadataFields && schema.metadataFields.length > 0 && (
        <ChipBar 
          fields={schema.metadataFields}
          data={data}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
};
