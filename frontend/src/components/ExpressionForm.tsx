interface ExpressionFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function ExpressionForm({ value, onChange, onSubmit, loading }: ExpressionFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSubmit();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="expression" className="block text-sm font-medium text-gray-700 mb-2">
          Cron Expression
        </label>
        <input
          id="expression"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="*/15 0 1,2,3,15 */2 1-5 /usr/bin/find"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          disabled={loading}
        />
        {!value.trim() && (
          <p className="mt-1 text-sm text-red-600">Please enter a cron expression</p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading || !value.trim()}
        aria-busy={loading}
        className="bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Parsing...' : 'Parse Expression'}
      </button>
    </form>
  );
}
