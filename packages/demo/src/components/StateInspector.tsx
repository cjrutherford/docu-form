import type { FC } from 'react';

interface Props {
  data: object;
}

export const StateInspector: FC<Props> = ({ data }) => {
  return (
    <div className="h-full bg-gray-900 text-white rounded-lg p-4 overflow-auto">
      <h2 className="text-lg font-semibold mb-4 text-gray-300">Live Form State</h2>
      <pre className="text-xs whitespace-pre-wrap break-all">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};
