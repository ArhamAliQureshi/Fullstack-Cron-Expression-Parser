import { useState, useRef } from 'react';
import ExpressionForm from './components/ExpressionForm';
import JsonView from './components/JsonView';
import ExplainBox from './components/ExplainBox';
import { postJson, postText } from './utils/fetchJson';
import type { ParseResponse } from './types';

const API_BASE = import.meta.env.VITE_API_BASE ?? "/api";
console.log(import.meta.env,"<<<<<<<")

function App() {
  const [expression, setExpression] = useState('');
  const [responseJson, setResponseJson] = useState<ParseResponse | null>(null);
  const [explanation, setExplanation] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);


  const handleSubmit = async () => {
    if (!expression.trim()) return;

    // Cancel any in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();
    
    setLoading(true);
    setError(null);

    try {
      const response = await postJson<ParseResponse>(
        `${API_BASE}/parse`,
        { expression: expression.trim() },
        abortControllerRef.current.signal
      );

      setResponseJson(response);

      // Make second API call for explanation
      try {
        const explanationResponse = await postText(
          `${API_BASE}/explain`,
          { expression: expression.trim() },
          abortControllerRef.current.signal
        );
        console.log(explanationResponse,"<<<<<<<<")
        setExplanation(explanationResponse);
      } catch (explanationErr) {
        console.log(explanationErr,"M<<<<<<<")
        // If explanation API fails, fall back to response explanation or default message
        setExplanation(response.explanation || "LLM(AI) services is not available");
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        // Request was cancelled, don't update state
        return;
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResponseJson(null);    
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-11 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Cron Expression Parser</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-11 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Expression Form */}
            <div className="bg-white rounded-2xl shadow p-4 md:p-6">
              <ExpressionForm
                value={expression}
                onChange={setExpression}
                onSubmit={handleSubmit}
                loading={loading}
              />
            </div>

            {/* Error Alert */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="text-red-800 text-sm">
                  <strong>Error:</strong> {error}
                </div>
              </div>
            )}

            {/* JSON View */}
            <JsonView data={responseJson} />
          </div>

          {/* Right Column */}
          <div>
            <ExplainBox text={explanation} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
