import React from 'react';
import { Shield, Lock, AlertTriangle, Cpu, Globe, Terminal, ShieldCheck, Zap, Server, Database, Cloud, HardDrive, BarChart3, FileText, ChevronRight } from 'lucide-react';
import { ThreatMap } from './ThreatMap';
import { cn } from '@/src/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export function EncryptionView() {
  const [text, setText] = React.useState('');
  const [encrypted, setEncrypted] = React.useState('');

  const handleEncrypt = () => {
    // Simple mock encryption for UI feel
    setEncrypted(btoa(text).split('').reverse().join(''));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Quantum Encryption Suite</h2>
        <p className="text-sm text-gray-500 font-mono">End-to-end cryptographic node communication for enterprise assets</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-cyber-card border border-cyber-border rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2 text-cyber-accent">
            <Terminal className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Plaintext Input</span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-48 bg-black border border-cyber-border rounded p-4 text-sm font-mono focus:border-cyber-accent outline-none transition-all resize-none"
            placeholder="Enter sensitive enterprise data for encryption..."
          />
          <button 
            onClick={handleEncrypt}
            className="w-full py-3 bg-cyber-accent text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_0_15px_rgba(0,245,255,0.2)]"
          >
            Execute Encryption Seq
          </button>
        </div>

        <div className="bg-cyber-card border border-cyber-border rounded-lg p-6 space-y-4 relative overflow-hidden">
          <div className="flex items-center gap-2 text-cyber-success">
            <Lock className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Encrypted Output</span>
          </div>
          <div className="w-full h-48 bg-black/50 border border-cyber-border rounded p-4 text-sm font-mono break-all overflow-y-auto">
            {encrypted || <span className="text-gray-700 italic">Waiting for quantum tunnel stabilization...</span>}
          </div>
          {encrypted && (
            <div className="absolute top-0 right-0 p-2">
              <div className="text-[10px] bg-cyber-success/20 text-cyber-success px-2 py-1 rounded border border-cyber-success/30 font-mono">
                SECURE
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function InfrastructureView() {
  const assets = [
    { name: 'Core Database', type: 'Database', status: 'Healthy', load: '12%', ip: '10.0.0.45', icon: Database },
    { name: 'Edge Gateway', type: 'Gateway', status: 'Warning', load: '88%', ip: '192.168.1.1', icon: Cloud },
    { name: 'Auth Cluster', type: 'Auth', status: 'Healthy', load: '45%', ip: '10.0.1.12', icon: Lock },
    { name: 'Backup Node', type: 'Storage', status: 'Healthy', load: '5%', ip: '10.5.0.90', icon: HardDrive },
    { name: 'Web Front-end', type: 'Server', status: 'Healthy', load: '32%', ip: '10.0.0.10', icon: Server },
    { name: 'ML Pipeline', type: 'Compute', status: 'Critical', load: '100%', ip: '10.2.0.22', icon: Zap },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Organizational Infrastructure</h2>
        <p className="text-sm text-gray-500 font-mono">Asset inventory and real-time operational health</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map((asset) => (
          <div key={asset.name} className="bg-cyber-card border border-cyber-border rounded-lg p-5 group hover:border-cyber-accent transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-black/40 rounded-lg border border-cyber-border">
                <asset.icon className={cn(
                  "w-6 h-6",
                  asset.status === 'Healthy' ? "text-cyber-success" : 
                  asset.status === 'Warning' ? "text-cyber-warning" : "text-cyber-danger"
                )} />
              </div>
              <div className={cn(
                "text-[10px] font-mono px-2 py-1 rounded border",
                asset.status === 'Healthy' ? "border-cyber-success/30 text-cyber-success bg-cyber-success/5" : 
                asset.status === 'Warning' ? "border-cyber-warning/30 text-cyber-warning bg-cyber-warning/5" : 
                "border-cyber-danger/30 text-cyber-danger bg-cyber-danger/5"
              )}>
                {asset.status.toUpperCase()}
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold">{asset.name}</h3>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[10px] text-gray-500 font-mono">{asset.ip}</span>
                <span className="text-[10px] text-cyber-accent font-mono">{asset.type}</span>
              </div>
            </div>
            <div className="mt-4 space-y-1">
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-gray-500 uppercase">Resource Load</span>
                <span className="text-white">{asset.load}</span>
              </div>
              <div className="w-full h-1 bg-black rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full transition-all duration-1000",
                    parseInt(asset.load) > 80 ? "bg-cyber-danger" : 
                    parseInt(asset.load) > 50 ? "bg-cyber-warning" : "bg-cyber-success"
                  )}
                  style={{ width: asset.load }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AssessmentView() {
  const riskCategories = [
    { name: 'Endpoint', score: 85, fill: '#00ff9d' },
    { name: 'Network', score: 45, fill: '#ffb700' },
    { name: 'Identity', score: 92, fill: '#00ff9d' },
    { name: 'Data', score: 68, fill: '#ffb700' },
    { name: 'App', score: 32, fill: '#ff4444' },
  ];

  const audits = [
    { name: 'ISO 27001 Compliance', status: 'Compliant', date: 'Oct 2025' },
    { name: 'SOC Type II', status: 'In Progress', date: 'Est. Dec 2025' },
    { name: 'GDPR Readiness', status: 'Gaps Found', date: 'Sep 2025' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Security Posture Assessment</h2>
        <p className="text-sm text-gray-500 font-mono">Quantified organizational risk and compliance tracking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-cyber-card border border-cyber-border rounded-lg p-6">
          <h3 className="text-xs font-mono text-cyber-accent uppercase tracking-widest mb-6 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Risk Vector Distribution
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskCategories} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#4b5563" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #1f1f1f', fontSize: '10px' }}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                  {riskCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="p-2 border border-cyber-border rounded text-center">
              <div className="text-[10px] text-gray-500 uppercase font-mono">Mean Score</div>
              <div className="text-lg font-bold text-cyber-warning font-mono">64.4</div>
            </div>
            <div className="p-2 border border-cyber-border rounded text-center">
              <div className="text-[10px] text-gray-500 uppercase font-mono">Critical Gaps</div>
              <div className="text-lg font-bold text-cyber-danger font-mono">3</div>
            </div>
            <div className="p-2 border border-cyber-border rounded text-center">
              <div className="text-[10px] text-gray-500 uppercase font-mono">Posture</div>
              <div className="text-lg font-bold text-cyber-accent font-mono">STABLE</div>
            </div>
          </div>
        </div>

        <div className="bg-cyber-card border border-cyber-border rounded-lg p-6 flex flex-col">
          <h3 className="text-xs font-mono text-cyber-accent uppercase tracking-widest mb-6 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Compliance Status
          </h3>
          <div className="flex-1 space-y-4">
            {audits.map((audit) => (
              <div key={audit.name} className="flex items-center justify-between p-4 bg-black/40 border border-cyber-border rounded-lg hover:bg-black/60 transition-all group">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    audit.status === 'Compliant' ? "bg-cyber-success shadow-[0_0_8px_rgba(0,255,157,0.4)]" : 
                    audit.status === 'In Progress' ? "bg-cyber-warning" : "bg-cyber-danger"
                  )} />
                  <div>
                    <div className="text-sm font-bold text-white">{audit.name}</div>
                    <div className="text-[10px] text-gray-500 font-mono">Last Evaluated: {audit.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "text-[10px] font-mono",
                    audit.status === 'Compliant' ? "text-cyber-success" : 
                    audit.status === 'In Progress' ? "text-cyber-warning" : "text-cyber-danger"
                  )}>
                    {audit.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-cyber-accent" />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-2 border border-dashed border-cyber-border text-[10px] font-mono uppercase text-gray-500 hover:text-cyber-accent hover:border-cyber-accent transition-all">
            Initiate External Audit
          </button>
        </div>
      </div>
    </div>
  );
}

export function IncidentsView() {
  const incidents = [
    { id: 'INC-902', type: 'DDoS', target: 'Mainframe-Alpha', status: 'Critical', time: '2 mins ago' },
    { id: 'INC-899', type: 'SQLi', target: 'User-DB-01', status: 'Mitigated', time: '14 mins ago' },
    { id: 'INC-895', type: 'Phishing', target: 'HR-Portal', status: 'Resolved', time: '1 hour ago' },
    { id: 'INC-890', type: 'Malware', target: 'Workstation-44', status: 'Quarantined', time: '3 hours ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Incident Response</h2>
          <p className="text-sm text-gray-500 font-mono">Enterprise-level threat management and resolution tracking</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <div className="text-[10px] text-gray-500 uppercase font-mono">Active</div>
            <div className="text-xl font-bold text-cyber-danger">12</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-gray-500 uppercase font-mono">Resolved</div>
            <div className="text-xl font-bold text-cyber-success">1,402</div>
          </div>
        </div>
      </div>

      <div className="bg-cyber-card border border-cyber-border rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/50 border-b border-cyber-border">
              <th className="p-4 text-[10px] font-mono uppercase text-gray-500">ID</th>
              <th className="p-4 text-[10px] font-mono uppercase text-gray-500">Type</th>
              <th className="p-4 text-[10px] font-mono uppercase text-gray-500">Target</th>
              <th className="p-4 text-[10px] font-mono uppercase text-gray-500">Status</th>
              <th className="p-4 text-[10px] font-mono uppercase text-gray-500">Time</th>
              <th className="p-4 text-[10px] font-mono uppercase text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cyber-border">
            {incidents.map((inc) => (
              <tr key={inc.id} className="hover:bg-white/5 transition-colors group">
                <td className="p-4 text-xs font-mono text-cyber-accent">{inc.id}</td>
                <td className="p-4 text-xs font-bold text-white">{inc.type}</td>
                <td className="p-4 text-xs text-gray-400">{inc.target}</td>
                <td className="p-4">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                    inc.status === 'Critical' ? "bg-cyber-danger/20 text-cyber-danger" :
                    inc.status === 'Mitigated' ? "bg-cyber-success/20 text-cyber-success" :
                    "bg-cyber-accent/20 text-cyber-accent"
                  )}>
                    {inc.status}
                  </span>
                </td>
                <td className="p-4 text-xs text-gray-500">{inc.time}</td>
                <td className="p-4">
                  <button className="text-[10px] font-mono uppercase text-cyber-accent hover:underline">Investigate</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function NodesView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Network Topology</h2>
        <p className="text-sm text-gray-500 font-mono">Real-time status of distributed security nodes</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="bg-cyber-card border border-cyber-border rounded-lg p-4 flex flex-col items-center gap-3 group hover:border-cyber-accent transition-all">
            <div className="relative">
              <Cpu className={cn(
                "w-8 h-8",
                Math.random() > 0.1 ? "text-cyber-success" : "text-cyber-danger animate-pulse"
              )} />
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyber-success" />
            </div>
            <div className="text-center">
              <div className="text-[10px] font-mono text-white">NODE-{100 + i}</div>
              <div className="text-[8px] font-mono text-gray-600 uppercase">Status: OK</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FullThreatMapView() {
  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Global Threat Matrix</h2>
        <p className="text-sm text-gray-500 font-mono">Full-scale visualization of planetary cyber warfare</p>
      </div>
      <div className="flex-1 min-h-[600px]">
        <ThreatMap />
      </div>
    </div>
  );
}
