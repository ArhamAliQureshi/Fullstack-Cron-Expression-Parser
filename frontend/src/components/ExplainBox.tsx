import { FaLightbulb } from 'react-icons/fa';

interface ExplainBoxProps {
  text: string | null;
}

export default function ExplainBox({ text }: ExplainBoxProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <FaLightbulb className="w-5 h-5 text-yellow-500" />
        AI Explanation
      </h2>
      <div className="text-gray-700 leading-relaxed">
        <pre>
          {text ? (
            <div className="overflow-y-auto max-h-96">
              {text}
            </div>
          ) : (
            <div className="text-gray-500 italic">No explanation yet</div>
          )}
        </pre>
      </div>
    </div>
  );
}
