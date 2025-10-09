interface JsonViewProps {
  data: unknown | null;
}

export default function JsonView({ data }: JsonViewProps) {
  if (data === null) {
    return (
      <div className="bg-white rounded-2xl shadow p-4 md:p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Parsed Data</h2>
        <div className="text-gray-500 italic">No data to display</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Parsed Data</h2>
      <pre className="bg-gray-50 rounded-lg p-4 overflow-auto text-sm font-mono text-gray-700 whitespace-pre-wrap">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
