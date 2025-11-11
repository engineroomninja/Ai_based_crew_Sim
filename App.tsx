
import React, { useState, useCallback } from 'react';
import { getESimRecommendation } from './services/geminiService';
import { UserInput, Recommendation } from './types';
import InputField from './components/InputField';
import ResultCard from './components/ResultCard';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<UserInput>({
    port: '',
    country: '',
    duration: '',
    usage: '',
  });
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserInput(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendation(null);
    
    try {
      const result = await getESimRecommendation(userInput);
      setRecommendation(result);
    } catch (err) {
      console.error("Error fetching recommendation:", err);
      setError("Failed to get an AI recommendation. Please check the console for more details.");
    } finally {
      setLoading(false);
    }
  }, [userInput]);

  // FIX: Added a `typeof value === 'string'` check to satisfy TypeScript's type checker before calling `.trim()`.
  const isFormIncomplete = Object.values(userInput).some(value => typeof value === 'string' && value.trim() === '');

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-violet-400 mb-2">
            CrewNetLink AI Advisor
          </h1>
          <p className="text-lg text-slate-400">
            Let AI recommend the best eSIM plan for your voyage.
          </p>
        </header>

        <main>
          <form 
            onSubmit={handleSubmit} 
            className="bg-slate-800/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-2xl shadow-violet-500/10 border border-slate-700 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                id="port"
                name="port"
                label="Current Port"
                placeholder="e.g., Port of Singapore"
                value={userInput.port}
                onChange={handleInputChange}
                icon="🛳️"
              />
              <InputField
                id="country"
                name="country"
                label="Country"
                placeholder="e.g., Japan"
                value={userInput.country}
                onChange={handleInputChange}
                icon="🌍"
              />
              <InputField
                id="duration"
                name="duration"
                label="Stay Duration"
                placeholder="e.g., 15 days"
                value={userInput.duration}
                onChange={handleInputChange}
                icon="⏱️"
              />
              <InputField
                id="usage"
                name="usage"
                label="Estimated Data Usage"
                placeholder="e.g., 500MB/day"
                value={userInput.usage}
                onChange={handleInputChange}
                icon="📶"
              />
            </div>
            <button
              type="submit"
              disabled={loading || isFormIncomplete}
              className="w-full text-lg font-semibold bg-violet-500 hover:bg-violet-400 disabled:bg-slate-600 disabled:cursor-not-allowed text-slate-900 py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-violet-300 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <LoadingSpinner />
                  <span>Recommending...</span>
                </>
              ) : (
                "🚀 Get Best Plan"
              )}
            </button>
          </form>

          <div className="mt-8 min-h-[200px]">
            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg text-center">
                <p className="font-bold">An Error Occurred</p>
                <p>{error}</p>
              </div>
            )}
            {recommendation && <ResultCard recommendation={recommendation} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;