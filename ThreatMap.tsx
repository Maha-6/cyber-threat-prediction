import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface Attack {
  id: string;
  from: [number, number]; // [x, y] percentage
  to: [number, number];
  type: 'DDoS' | 'Malware' | 'Phishing' | 'Exploit';
  severity: 'low' | 'medium' | 'high' | 'critical';
}

const ATTACK_TYPES = ['DDoS', 'Malware', 'Phishing', 'Exploit'] as const;
const SEVERITIES = ['low', 'medium', 'high', 'critical'] as const;

export function ThreatMap() {
  const [attacks, setAttacks] = useState<Attack[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newAttack: Attack = {
        id: Math.random().toString(36).substr(2, 9),
        from: [Math.random() * 100, Math.random() * 100],
        to: [Math.random() * 100, Math.random() * 100],
        type: ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)],
        severity: SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)],
      };

      setAttacks((prev) => [...prev.slice(-15), newAttack]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[400px] bg-cyber-card border border-cyber-border rounded-lg overflow-hidden cyber-grid"
    >
      {/* Simplified World Map Background (SVG) */}
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M150,150 L200,120 L250,140 L300,110 L350,130 L400,100 L450,120 L500,90 L550,110 L600,80 L650,100 L700,70 L750,90 L800,60 L850,80 L900,50 L950,70 L950,450 L50,450 Z"
          fill="currentColor"
          className="text-cyber-accent"
        />
        {/* Just some abstract shapes to represent continents */}
        <circle cx="200" cy="200" r="50" fill="currentColor" className="text-cyber-accent" />
        <circle cx="500" cy="300" r="80" fill="currentColor" className="text-cyber-accent" />
        <circle cx="800" cy="200" r="60" fill="currentColor" className="text-cyber-accent" />
      </svg>

      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-xs font-mono text-cyber-accent uppercase tracking-widest flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-accent"></span>
          </span>
          Live Threat Feed
        </h3>
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <AnimatePresence>
          {attacks.map((attack) => (
            <React.Fragment key={attack.id}>
              {/* Attack Line */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                d={`M ${attack.from[0]}% ${attack.from[1]}% L ${attack.to[0]}% ${attack.to[1]}%`}
                stroke={attack.severity === 'critical' ? '#ff4444' : '#00f5ff'}
                strokeWidth="1"
                fill="none"
              />
              {/* Impact Point */}
              <motion.circle
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1, delay: 0.8 }}
                cx={`${attack.to[0]}%`}
                cy={`${attack.to[1]}%`}
                r="4"
                fill={attack.severity === 'critical' ? '#ff4444' : '#00f5ff'}
              />
            </React.Fragment>
          ))}
        </AnimatePresence>
      </svg>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1">
        {SEVERITIES.map((sev) => (
          <div key={sev} className="flex items-center gap-2 text-[10px] font-mono uppercase">
            <div className={cn(
              "w-2 h-2 rounded-full",
              sev === 'critical' ? "bg-cyber-danger" : 
              sev === 'high' ? "bg-cyber-warning" : "bg-cyber-accent"
            )} />
            {sev}
          </div>
        ))}
      </div>
    </div>
  );
}
