import React, { useState, useEffect } from 'react';
import { MoodEntry } from '../types';
import { TRANSLATIONS } from '../constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Save, Smile, Frown, Meh } from 'lucide-react';

interface MoodTrackerProps {
  language: 'en' | 'fa';
}

export const MoodTracker: React.FC<MoodTrackerProps> = ({ language }) => {
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [score, setScore] = useState(7);
  const [notes, setNotes] = useState('');
  const t = TRANSLATIONS[language];
  const isRTL = language === 'fa';

  useEffect(() => {
    const saved = localStorage.getItem('serenity_moods');
    if (saved) {
      setMoods(JSON.parse(saved));
    }
  }, []);

  const saveMood = () => {
    const newMood: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      score,
      notes,
      tags: []
    };
    
    // Check if entry for today exists
    const exists = moods.find(m => m.date === newMood.date);
    let updatedMoods;
    if (exists) {
        updatedMoods = moods.map(m => m.date === newMood.date ? newMood : m);
    } else {
        updatedMoods = [...moods, newMood].sort((a, b) => a.date.localeCompare(b.date));
    }

    setMoods(updatedMoods);
    localStorage.setItem('serenity_moods', JSON.stringify(updatedMoods));
    setNotes('');
    alert(isRTL ? 'حال شما ثبت شد' : 'Mood Logged!');
  };

  // Data for chart
  const chartData = moods.slice(-7).map(m => ({
    name: m.date.slice(5), // MM-DD
    score: m.score
  }));

  return (
    <div className="h-full overflow-y-auto pr-2">
        <h2 className={`text-2xl font-bold text-slate-800 mb-6 ${isRTL ? 'font-persian text-right' : ''}`}>
            {t.moodOverview}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Input Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className={`text-lg font-semibold mb-6 text-slate-700 ${isRTL ? 'text-right font-persian' : ''}`}>{t.saveMood}</h3>
                
                <div className="mb-8">
                    <label className={`block text-sm font-medium text-slate-500 mb-2 ${isRTL ? 'text-right' : ''}`}>{t.moodScore}</label>
                    <input 
                        type="range" 
                        min="1" 
                        max="10" 
                        value={score} 
                        onChange={(e) => setScore(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    />
                    <div className="flex justify-between mt-2 text-slate-400 text-xs">
                        <Frown size={20} className="text-red-400" />
                        <Meh size={20} className="text-yellow-400" />
                        <Smile size={20} className="text-emerald-400" />
                    </div>
                    <div className="text-center font-bold text-3xl text-primary-600 mt-4">{score}</div>
                </div>

                <div className="mb-6">
                     <label className={`block text-sm font-medium text-slate-500 mb-2 ${isRTL ? 'text-right' : ''}`}>{t.moodNotes}</label>
                     <textarea 
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className={`w-full p-3 bg-slate-50 border border-slate-200 rounded-xl h-24 focus:ring-2 focus:ring-primary-100 focus:outline-none ${isRTL ? 'text-right font-persian' : ''}`}
                     />
                </div>

                <button 
                    onClick={saveMood}
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                    <Save size={18} />
                    {t.saveMood}
                </button>
            </div>

            {/* Chart Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
                 <h3 className={`text-lg font-semibold mb-6 text-slate-700 ${isRTL ? 'text-right font-persian' : ''}`}>{t.history}</h3>
                 <div className="flex-1 w-full min-h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                            <YAxis domain={[0, 10]} stroke="#64748b" fontSize={12} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                            />
                            <Line 
                                type="monotone" 
                                dataKey="score" 
                                stroke="#0ea5e9" 
                                strokeWidth={3} 
                                dot={{ fill: '#0ea5e9', strokeWidth: 2 }} 
                                activeDot={{ r: 8 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                 </div>
            </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
                <div className="opacity-80 text-sm font-medium mb-1">{t.sessionsCount}</div>
                <div className="text-4xl font-bold">{moods.length}</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl p-6 text-white shadow-lg shadow-teal-200">
                <div className="opacity-80 text-sm font-medium mb-1">{t.averageMood}</div>
                <div className="text-4xl font-bold">
                    {moods.length > 0 ? (moods.reduce((a, b) => a + b.score, 0) / moods.length).toFixed(1) : '-'}
                </div>
            </div>
        </div>
    </div>
  );
};
