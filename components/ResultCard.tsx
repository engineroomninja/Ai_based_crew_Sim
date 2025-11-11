
import React from 'react';
import { Recommendation } from '../types';

interface ResultCardProps {
  recommendation: Recommendation;
}

const ResultCard: React.FC<ResultCardProps> = ({ recommendation }) => {
  return (
    <div className="bg-gradient-to-br from-violet-500/10 to-slate-800/20 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-violet-500/30 animate-fade-in">
      <h3 className="text-2xl font-bold text-center mb-6 text-violet-300">🏆 Your Recommended Plan 🏆</h3>
      <div className="space-y-4 text-slate-200">
        <div className="flex items-start">
          <span className="text-2xl mr-4">📡</span>
          <div>
            <p className="font-semibold text-slate-400">Plan</p>
            <p className="text-lg font-bold">{recommendation.recommendedPlan}</p>
          </div>
        </div>
        <div className="flex items-start">
          <span className="text-2xl mr-4">💰</span>
          <div>
            <p className="font-semibold text-slate-400">Price</p>
            <p className="text-lg font-bold">{recommendation.price}</p>
          </div>
        </div>
        <div className="flex items-start">
          <span className="text-2xl mr-4">💡</span>
          <div>
            <p className="font-semibold text-slate-400">Reason</p>
            <p className="text-lg">{recommendation.reason}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;