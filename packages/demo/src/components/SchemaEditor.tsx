import type { FC } from 'react';

interface Props {
  schemaText: string;
  setSchemaText: (text: string) => void;
  onApply: () => void;
  error: string | null;
}

export const SchemaEditor: FC<Props> = ({ schemaText, setSchemaText, onApply, error }) => {
  return (
    <div className="h-full flex flex-col bg-gray-800 text-white rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-300">Dynamic Schema</h2>
      <textarea 
        value={schemaText}
        onChange={(e) => setSchemaText(e.target.value)}
        className="flex-grow bg-gray-900 border border-gray-700 rounded-md p-2 text-xs font-mono whitespace-pre-wrap focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button 
        onClick={onApply}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
      >
        Apply Schema
      </button>
      {error && (
        <div className="mt-2 p-2 bg-red-900/50 border border-red-700 text-red-300 rounded-md text-xs">
          <p className="font-bold">Schema Error:</p>
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};
