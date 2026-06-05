import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface RiskGaugeProps {
  value: number; // 0 to 100
  label: string;
}

export function RiskGauge({ value, label }: RiskGaugeProps) {
  const rotation = (value / 100) * 180 - 90;
  
  const getColor = (v: number) => {
    if (v < 30) return '#00ff9d';
    if (v < 70) return '#ffb700';
    return '#ff4444';
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-cyber-card border border-cyber-border rounded-lg h-full">
      <div className="relative w-48 h-24 overflow-hidden">
        {/* Gauge Track */}
        <div className="absolute top-0 left-0 w-48 h-48 border-[12px] border-cyber-border rounded-full" />
        
        {/* Gauge Value */}
        <motion.div 
          initial={{ rotate: -90 }}
          animate={{ rotate: rotation }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-0 left-0 w-48 h-48 border-[12px] rounded-full"
          style={{ 
            borderColor: getColor(value),
            clipPath: 'polygon(50% 50%, 0% 0%, 100% 0%)'
          }}
        />

        {/* Needle */}
        <motion.div
          initial={{ rotate: -90 }}
          animate={{ rotate: rotation }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute bottom-0 left-1/2 w-1 h-20 bg-white origin-bottom -translate-x-1/2 z-10"
        >
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-white rounded-full" />
        </motion.div>
      </div>
      
      <div className="mt-4 text-center">
        <div className="text-4xl font-bold font-mono tracking-tighter" style={{ color: getColor(value) }}>
          {value}%
        </div>
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 mt-1">
          {label}
        </div>
      </div>
    </div>
  );
}

export function AttackLog() {
  const [logs, setLogs] = React.useState<any[]>([]);

  React.useEffect(() => {
    const types = ['SQLi', 'XSS', 'Brute Force', 'DDoS', 'Zero-Day', 'RCE'];
    const regions = ['US-EAST', 'EU-WEST', 'AP-SOUTH', 'CN-NORTH', 'RU-CENTRAL'];
    
    const interval = setInterval(() => {
      const newLog = {
        id: Math.random().toString(36).substr(2, 5),
        time: new Date().toLocaleTimeString(),
        type: types[Math.floor(Math.random() * types.length)],
        region: regions[Math.floor(Math.random() * regions.length)],
        status: Math.random() > 0.3 ? 'BLOCKED' : 'MITIGATED',
      };
      setLogs(prev => [newLog, ...prev].slice(0, 10));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-cyber-card border border-cyber-border rounded-lg p-4 h-full overflow-hidden flex flex-col">
      <h3 className="text-xs font-mono text-cyber-accent uppercase tracking-widest mb-4 flex items-center justify-between">
        System Logs
        <span className="text-[10px] text-gray-600">v2.4.0-stable</span>
      </h3>
      <div className="flex-1 space-y-2 font-mono text-[10px] overflow-y-auto">
        {logs.map((log) => (
          <div key={log.id} className="flex items-center gap-3 border-b border-cyber-border/50 pb-2 animate-in fade-in slide-in-from-left-2">
            <span className="text-gray-600">[{log.time}]</span>
            <span className="text-cyber-accent">ID:{log.id}</span>
            <span className="text-white font-bold">{log.type}</span>
            <span className="text-gray-500">@{log.region}</span>
            <span className={cn(
              "ml-auto px-1 rounded",
              log.status === 'BLOCKED' ? "bg-cyber-danger/20 text-cyber-danger" : "bg-cyber-success/20 text-cyber-success"
            )}>
              {log.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
