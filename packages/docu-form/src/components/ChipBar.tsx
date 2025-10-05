import { type MetadataField } from '../types';
import { Chip } from './Chip';

export type ChipBarProps = {
  fields: MetadataField[];
  data: Record<string, any>;
  onUpdate: (fieldId: string, newValue: any) => void;
  style?: React.CSSProperties;
  className?: string;
};

export const ChipBar = ({ fields, data, onUpdate, style, className }: ChipBarProps) => {
  return (
    <div style={style} className={`flex flex-wrap items-center gap-2 ${className || ''}`}>
      {fields.map(field => (
        <Chip 
          key={field.id}
          field={field}
          value={data[field.id]}
          onUpdate={(newValue) => onUpdate(field.id, newValue)}
        />
      ))}
    </div>
  );
};
