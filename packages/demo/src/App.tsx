import { useState, useCallback } from 'react';
import { GenericEditor, type FormSchema } from '../../docu-form/src';
import { StateInspector } from './components/StateInspector';
import { SchemaEditor } from './components/SchemaEditor';
import { sampleSchema as initialSchema } from './sample-schema';

// Helper to pretty-print the schema, converting icon elements to strings
const schemaToString = (schema: FormSchema): string => {
  const replacer = (key: string, value: any) => {
    if (key === 'icon' && value.type) {
      return `<${value.type.displayName} />`;
    }
    return value;
  };
  return JSON.stringify(schema, replacer, 2);
};

function App() {
  const [data, setData] = useState<Record<string, any>>({
    title: 'Implement the Core Editing Experience',
    status: 'in-progress',
    assignees: ['chris'],
    isPublic: true,
  });
  const [schema, setSchema] = useState<FormSchema>(initialSchema);
  const [schemaText, setSchemaText] = useState<string>(schemaToString(initialSchema));
  const [schemaError, setSchemaError] = useState<string | null>(null);

  const handleApplySchema = useCallback(() => {
    try {
      // This is a simplified parser. A real implementation would need to 
      // dynamically re-create the icon components from the string representation.
      const parsedSchema = JSON.parse(schemaText, (key, value) => {
        if (key === 'icon') {
          // In a real app, you'd have a map to look up the component.
          // For this demo, we'll just nullify it as we can't eval().
          const matchedIcon = initialSchema.metadataFields.find(f => f.label === value.match(/<(\w+)/)?.[1])?.icon;
          return matchedIcon || null;
        }
        return value;
      });
      setSchema(parsedSchema);
      setSchemaError(null);
    } catch (e: any) {
      setSchemaError(e.message);
    }
  }, [schemaText]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 font-sans">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold">DocuForm Demo</h1>
        <p className="text-lg text-gray-400 mt-2">A schema-driven, document-style form editor.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
        
        {/* Main Editor */}
        <div className="lg:col-span-7 bg-white rounded-xl p-4">
          <GenericEditor 
            schema={schema}
            initialData={data}
            onDataChange={setData}
          />
        </div>

        {/* Side Panels */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <StateInspector data={data} />
          <SchemaEditor 
            schemaText={schemaText}
            setSchemaText={setSchemaText}
            onApply={handleApplySchema}
            error={schemaError}
          />
        </div>

      </div>
    </div>
  );
}

export default App;