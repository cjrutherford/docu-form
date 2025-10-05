import { useState, type KeyboardEvent } from 'react';
import * as Popover from '@radix-ui/react-popover';
import * as RadixSelect from '@radix-ui/react-select';
import * as Switch from '@radix-ui/react-switch';
import { Check, ChevronsUpDown, Plus, X } from 'lucide-react';
import { type MetadataField } from '../types';

// --- Helper to display the value nicely ---
type DisplayValueProps = {
  field: MetadataField;
  value: any;
};

const DisplayValue = ({ field, value }: DisplayValueProps) => {
  if (value === null || typeof value === 'undefined' || (Array.isArray(value) && value.length === 0)) {
    return <span className="text-gray-400">Empty</span>;
  }

  switch (field.type) {
    case 'toggle':
      return value ? 'On' : 'Off';
    case 'select':
      return field.options?.find(opt => opt.value === value)?.label || <span className="text-red-500">Invalid</span>;
    case 'multiselect':
      return (
        <div className="flex flex-wrap gap-1">
          {(value as any[]).map((val: any) => (
            <span key={val} className="bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded-md text-xs font-medium">
              {field.options?.find(opt => opt.value === val)?.label || 'Invalid'}
            </span>
          ))}
        </div>
      );
    case 'array':
      return `${value.length} item(s)`;
    default:
      return <span className="text-red-500">Unknown Type</span>;
  }
};

// --- Controls inside the Popover ---
const ToggleControl = ({ value, onUpdate }: { value: boolean; onUpdate: (v: boolean) => void; }) => (
  <div className="flex items-center gap-2">
    <Switch.Root
      checked={value}
      onCheckedChange={onUpdate}
      className="w-11 h-6 bg-gray-200 rounded-full relative data-[state=checked]:bg-blue-600 outline-none cursor-pointer transition-colors"
    >
      <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[1.1rem]" />
    </Switch.Root>
    <span className="text-sm text-gray-700">{value ? 'On' : 'Off'}</span>
  </div>
);

const SelectControl = ({ value, onUpdate, field }: { value: any; onUpdate: (v: any) => void; field: MetadataField; }) => (
  <RadixSelect.Root value={value?.toString()} onValueChange={onUpdate}>
    <RadixSelect.Trigger className="flex items-center justify-between w-full px-3 py-2 text-sm bg-white border rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
      <RadixSelect.Value placeholder="Select an option..." />
      <RadixSelect.Icon><ChevronsUpDown className="h-4 w-4 opacity-50" /></RadixSelect.Icon>
    </RadixSelect.Trigger>
    <RadixSelect.Portal>
      <RadixSelect.Content position="popper" sideOffset={5} className="bg-white border rounded-lg shadow-lg w-full z-50">
        <RadixSelect.Viewport className="p-1">
          {field.options?.map(opt => (
            <RadixSelect.Item key={opt.value} value={opt.value.toString()} className="text-sm rounded-md px-3 py-2 flex items-center relative select-none data-[highlighted]:bg-gray-100 outline-none">
              <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
              <RadixSelect.ItemIndicator className="absolute left-2 w-5 inline-flex items-center">
                <Check className="h-4 w-4" />
              </RadixSelect.ItemIndicator>
            </RadixSelect.Item>
          ))}
        </RadixSelect.Viewport>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  </RadixSelect.Root>
);

const MultiSelectControl = ({ value, onUpdate, field }: { value: any[]; onUpdate: (v: any[]) => void; field: MetadataField; }) => {
  const currentValues = new Set(value || []);
  const handleToggle = (val: any) => {
    const newValues = new Set(currentValues);
    if (newValues.has(val)) {
      newValues.delete(val);
    } else {
      newValues.add(val);
    }
    onUpdate(Array.from(newValues));
  };

  return (
    <div className="flex flex-col gap-2">
      {field.options?.map(opt => (
        <label key={opt.value} className="flex items-center gap-2 text-sm cursor-pointer">
          <input 
            type="checkbox" 
            checked={currentValues.has(opt.value)} 
            onChange={() => handleToggle(opt.value)} 
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          {opt.label}
        </label>
      ))}
    </div>
  );
};

const ArrayControl = ({ value, onUpdate }: { value: string[]; onUpdate: (v: string[]) => void; }) => {
  const [input, setInput] = useState('');
  const currentItems = value || [];

  const handleAdd = () => {
    if (input.trim()) {
      onUpdate([...currentItems, input.trim()]);
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleRemove = (index: number) => {
    const newItems = [...currentItems];
    newItems.splice(index, 1);
    onUpdate(newItems);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input 
          type="text" 
          value={input} 
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-grow px-3 py-2 text-sm bg-white border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add new item..."
        />
        <button onClick={handleAdd} className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-col gap-1 mt-2 max-h-32 overflow-y-auto">
        {currentItems.map((item, i) => (
          <div key={i} className="flex items-center justify-between bg-gray-100 px-2 py-1 rounded-md text-sm">
            <span>{item}</span>
            <button onClick={() => handleRemove(i)} className="text-gray-500 hover:text-red-600">
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Chip Component ---
export type ChipProps = {
  field: MetadataField;
  value: any;
  onUpdate: (newValue: any) => void;
  style?: React.CSSProperties;
  className?: string;
};

export const Chip = ({ field, value, onUpdate, style, className }: ChipProps) => {
  const renderControl = () => {
    switch (field.type) {
      case 'toggle':
        return <ToggleControl value={!!value} onUpdate={onUpdate} />;
      case 'select':
        return <SelectControl value={value} onUpdate={onUpdate} field={field} />;
      case 'multiselect':
        return <MultiSelectControl value={value || []} onUpdate={onUpdate} field={field} />;
      case 'array':
        return <ArrayControl value={value || []} onUpdate={onUpdate} />;
      default:
        return null;
    }
  };

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button style={style} className={`flex items-center gap-2 text-sm transition-colors ${className || ''}`}>
          <div className="text-gray-500">{field.icon}</div>
          <span className="font-medium text-gray-800">{field.label}:</span>
          <div className="text-gray-600">
            <DisplayValue field={field} value={value} />
          </div>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content 
          sideOffset={5} 
          className="bg-white border rounded-lg shadow-xl p-4 w-64 z-50 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
        >
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-semibold text-gray-900">{field.label}</h3>
            {renderControl()}
          </div>
          <Popover.Arrow className="fill-white" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
