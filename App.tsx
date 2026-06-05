import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  LayoutDashboard, 
  Globe, 
  Lock, 
  AlertTriangle, 
  Cpu, 
  Search,
  Menu,
  Bell,
  User,
  LogOut,
  Loader2,
  Server,
  BarChart3,
  ShieldAlert,
  Activity
} from 'lucide-react';
import { 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { ThreatMap } from './components/ThreatMap';
import { PredictionPanel } from './components/PredictionPanel';
import { RiskGauge, AttackLog } from './components/DashboardComponents';
import { 
  EncryptionView, 
  IncidentsView, 
  NodesView, 
  FullThreatMapView,
  InfrastructureView,
  AssessmentView
} from './components/Views';
import { cn } from './lib/utils';
import { getStoredUser, logoutMock, User as AppUser } from './lib/auth';
import { Login } from './components/Login';

const chartData = [
  { time: '00:00', attacks: 400, blocked: 380 },
  { time: '04:00', attacks: 600, blocked: 550 },
  { time: '08:00', attacks: 800, blocked: 780 },
  { time: '12:00', attacks: 1200, blocked: 1100 },
  { time: '16:00', attacks: 900, blocked: 880 },
  { time: '20:00', attacks: 1500, blocked: 1450 },
  { time: '23:59', attacks: 1100, blocked: 1080 },
];

type ViewType = 'Dashboard' | 'Infrastructure' | 'Assessment' | 'Threat Map' | 'Incidents' | 'Encryption' | 'Nodes';

const menuItems: { icon: any; label: ViewType }[] = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Server, label: 'Infrastructure' },
  { icon: BarChart3, label: 'Assessment' },
  { icon: Globe, label: 'Threat Map' },
  { icon: ShieldAlert, label: 'Incidents' },
  { icon: Lock, label: 'Encryption' },
  { icon: Cpu, label: 'Nodes' },
];

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentView, setCurrentView] = useState<ViewType>('Dashboard');
  const [user, setUser] = useState<AppUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // Check for stored user on mount
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setAuthLoading(false);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutMock();
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-cyber-bg flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyber-accent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'Threat Map':
        return <FullThreatMapView />;
      case 'Encryption':
        return <EncryptionView />;
      case 'Incidents':
        return <IncidentsView />;
      case 'Nodes':
        return <NodesView />;
      case 'Infrastructure':
        return <InfrastructureView />;
      case 'Assessment':
        return <AssessmentView />;
      default:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            {/* Top Row: Map and Prediction */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-mono text-cyber-accent uppercase tracking-[0.3em]">Corporate Threat Landscape</h2>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-mono text-gray-500">LAT: 34.0522</span>
                    <span className="text-[10px] font-mono text-gray-500">LNG: -118.2437</span>
                  </div>
                </div>
                <ThreatMap />
              </div>
              <div className="lg:col-span-1">
                <PredictionPanel />
              </div>
            </div>

            {/* Middle Row: Stats and Logs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1">
                <RiskGauge value={74} label="Org Risk Index" />
              </div>
              <div className="lg:col-span-2 bg-cyber-card border border-cyber-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xs font-mono text-cyber-accent uppercase tracking-widest">Inbound Vector Frequency (24h)</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyber-accent rounded-full" />
                      <span className="text-[10px] font-mono uppercase text-gray-400">Attempts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyber-success rounded-full" />
                      <span className="text-[10px] font-mono uppercase text-gray-400">Neutralized</span>
                    </div>
                  </div>
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorAttacks" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#00f5ff" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
                      <XAxis 
                        dataKey="time" 
                        stroke="#4b5563" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <YAxis 
                        stroke="#4b5563" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #1f1f1f', fontSize: '10px' }}
                        itemStyle={{ color: '#00f5ff' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="attacks" 
                        stroke="#00f5ff" 
                        fillOpacity={1} 
                        fill="url(#colorAttacks)" 
                        strokeWidth={2}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="blocked" 
                        stroke="#00ff9d" 
                        fill="transparent" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="lg:col-span-1">
                <AttackLog />
              </div>
            </div>

            {/* Bottom Row: Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Managed Assets', value: '4,209', trend: '+12%', color: 'text-cyber-accent' },
                { label: 'Ingest Rate', value: '1.4 TB/s', trend: '+0.4%', color: 'text-white' },
                { label: 'Compliance Score', value: '94%', trend: '+2%', color: 'text-cyber-success' },
                { label: 'Avg MTTR', value: '12m', trend: '-2m', color: 'text-cyber-warning' },
              ].map((stat) => (
                <div key={stat.label} className="bg-cyber-card border border-cyber-border rounded-lg p-4">
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="flex items-end justify-between">
                    <div className={cn("text-xl font-bold font-mono", stat.color)}>{stat.value}</div>
                    <div className="text-[10px] font-mono text-cyber-success">{stat.trend}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-cyber-bg text-gray-300 flex overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={cn(
        "bg-cyber-card border-r border-cyber-border transition-all duration-300 flex flex-col z-50",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-cyber-border">
          <div className="w-8 h-8 bg-cyber-accent rounded flex items-center justify-center text-black shadow-[0_0_15px_rgba(0,245,255,0.3)]">
            <Shield className="w-5 h-5" />
          </div>
          {isSidebarOpen && <span className="font-bold text-white tracking-tighter text-xl uppercase italic">AEGIS</span>}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setCurrentView(item.label)}
              className={cn(
                "w-full flex items-center gap-4 p-3 rounded-lg transition-all group relative",
                currentView === item.label ? "bg-cyber-accent/10 text-cyber-accent border-r-2 border-cyber-accent" : "hover:bg-white/5 text-gray-500 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", currentView === item.label ? "text-cyber-accent" : "text-gray-500 group-hover:text-white")} />
              {isSidebarOpen && <span className="text-sm font-medium uppercase tracking-widest">{item.label}</span>}
              {currentView === item.label && (
                <div className="absolute inset-y-0 left-0 w-1 bg-cyber-accent shadow-[0_0_10px_#00f5ff]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-cyber-border">
          <div className="bg-black/40 rounded-lg p-3 flex items-center gap-3">
            <img 
              src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} 
              alt="Avatar" 
              className="w-8 h-8 rounded-full bg-cyber-border"
            />
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <div className="text-[10px] font-bold text-white truncate">{user.displayName || user.email}</div>
                <div className="text-[8px] text-cyber-success uppercase font-mono">Operator Validated</div>
              </div>
            )}
            <button 
              onClick={handleLogout}
              className="text-gray-500 hover:text-cyber-danger transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-cyber-border bg-cyber-card/50 backdrop-blur-md flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-500 hover:text-white">
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden md:flex items-center gap-2 bg-black/50 border border-cyber-border rounded-full px-4 py-1.5">
              <Search className="w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="PROBE NETWORK..." 
                className="bg-transparent border-none outline-none text-[10px] w-48 font-mono uppercase"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-mono text-white tracking-widest">{currentTime.toLocaleTimeString()}</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{currentTime.toLocaleDateString()}</div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative text-gray-500 hover:text-white">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-danger rounded-full" />
              </button>
              <div className="h-8 w-px bg-cyber-border" />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyber-success rounded-full animate-pulse shadow-[0_0_10px_rgba(0,255,157,0.5)]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyber-success">Link Established</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="flex-1 overflow-y-auto p-8">
          {renderView()}
        </div>

        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </main>
    </div>
  );
}
