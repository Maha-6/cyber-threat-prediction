import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { motion } from 'motion/react';
import { Brain, ShieldAlert, Zap, Loader2, Terminal } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function PredictionPanel() {
  const [scenario, setScenario] = useState('');
  const [sector, setSector] = useState('Technology');
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!scenario.trim()) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As an organizational cyber threat consultant, analyze this scenario for a company in the ${sector} sector. 
        Provide a structured prediction focusing on business impact, risk level, and enterprise mitigation.
        Scenario: ${scenario}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: { type: Type.STRING, description: "Low, Medium, High, or Critical" },
              impactScore: { type: Type.NUMBER, description: "Score from 0 to 100" },
              summary: { type: Type.STRING },
              potentialTargets: { type: Type.ARRAY, items: { type: Type.STRING } },
              mitigationSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              probability: { type: Type.STRING, description: "Percentage probability" }
            },
            required: ["riskLevel", "impactScore", "summary", "potentialTargets", "mitigationSteps", "probability"]
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      setPrediction(data);
    } catch (error) {
      console.error("Prediction failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="bg-cyber-card border border-cyber-border rounded-lg p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Brain className="w-5 h-5 text-cyber-accent" />
          <h2 className="text-lg font-bold uppercase tracking-tight">AI Threat Predictor</h2>
        </div>
        
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Target Sector</label>
          <select 
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full bg-black border border-cyber-border rounded px-3 py-2 text-xs font-mono text-white focus:border-cyber-accent outline-none appearance-none"
          >
            {['Technology', 'Finance', 'Healthcare', 'Energy', 'Government', 'Retail'].map(s => (
              <option key={s} value={s}>{s.toUpperCase()}</option>
            ))}
          </select>
        </div>
        
        <div className="relative">
          <textarea
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            placeholder="Describe a potential threat scenario (e.g., 'New RCE vulnerability in major cloud provider' or 'Coordinated state-sponsored phishing campaign')..."
            className="w-full h-32 bg-black border border-cyber-border rounded p-3 text-sm font-mono focus:border-cyber-accent focus:ring-1 focus:ring-cyber-accent outline-none transition-all resize-none"
          />
          <div className="absolute bottom-2 right-2">
            <Terminal className="w-4 h-4 text-cyber-border" />
          </div>
        </div>

        <button
          onClick={handlePredict}
          disabled={loading || !scenario.trim()}
          className="w-full py-3 bg-cyber-accent/10 border border-cyber-accent text-cyber-accent font-bold uppercase tracking-widest text-xs hover:bg-cyber-accent hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing Scenario...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Generate Forecast
            </>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {prediction ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-cyber-card border border-cyber-border rounded-lg p-6 space-y-6"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className={cn(
                  "px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border",
                  prediction.riskLevel === 'Critical' ? "border-cyber-danger text-cyber-danger bg-cyber-danger/10" :
                  prediction.riskLevel === 'High' ? "border-cyber-warning text-cyber-warning bg-cyber-warning/10" :
                  "border-cyber-accent text-cyber-accent bg-cyber-accent/10"
                )}>
                  {prediction.riskLevel} Risk
                </span>
                <h3 className="text-xl font-bold mt-2">{prediction.probability} Probability</h3>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono text-gray-500 uppercase">Impact Score</div>
                <div className="text-3xl font-bold text-cyber-accent">{prediction.impactScore}/100</div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono text-cyber-accent uppercase tracking-widest">Executive Summary</h4>
              <p className="text-sm text-gray-400 leading-relaxed italic border-l-2 border-cyber-border pl-4">
                "{prediction.summary}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyber-accent uppercase tracking-widest">Potential Targets</h4>
                <ul className="space-y-1">
                  {prediction.potentialTargets.map((target: string, i: number) => (
                    <li key={i} className="text-xs text-gray-500 flex items-center gap-2">
                      <div className="w-1 h-1 bg-cyber-accent rounded-full" />
                      {target}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyber-accent uppercase tracking-widest">Mitigation</h4>
                <ul className="space-y-1">
                  {prediction.mitigationSteps.map((step: string, i: number) => (
                    <li key={i} className="text-xs text-gray-500 flex items-center gap-2">
                      <ShieldAlert className="w-3 h-3 text-cyber-warning" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="h-full border border-dashed border-cyber-border rounded-lg flex flex-col items-center justify-center p-8 text-center opacity-50">
            <Brain className="w-12 h-12 mb-4 text-cyber-border" />
            <p className="text-sm font-mono uppercase tracking-widest text-cyber-border">
              Awaiting Input for Analysis
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
