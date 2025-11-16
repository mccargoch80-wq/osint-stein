import React, { useState } from 'react';
import { Search, User, Clock, Network, FileText, TrendingUp, Zap, ChevronRight, ChevronDown, MapPin, Mail, Phone, Instagram, Facebook, Twitter, Linkedin, AlertCircle, CheckCircle, Loader, Download, Eye, Settings, Lock, Play, X } from 'lucide-react';

const OSINTDashboard = () => {
  const [activeSection, setActiveSection] = useState('input');
  const [collapsedSections, setCollapsedSections] = useState({});
  const [totalFindings, setTotalFindings] = useState(0);
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [showQuotaAlert, setShowQuotaAlert] = useState(false);

  const [apiKeys, setApiKeys] = useState({
    hunter: '',
    numverify: '',
    hibp: ''
  });

  const [hunterQuota, setHunterQuota] = useState({
    used: 10,
    total: 50,
    resetDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
  });

  const getQuotaColor = (remaining) => {
    if (remaining >= 20) return '#00ff88';
    if (remaining >= 10) return '#ffaa00';
    return '#ff4444';
  };

  const getRemainingDays = () => {
    const now = new Date();
    const diff = hunterQuota.resetDate - now;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };
  
  const remaining = hunterQuota.total - hunterQuota.used;

  React.useEffect(() => {
    if (remaining <= 10 && remaining > 0 && !showQuotaAlert) {
      setShowQuotaAlert(true);
    }
  }, [remaining, showQuotaAlert]);

  const [investigationResults, setInvestigationResults] = useState({
    sherlock: { status: 'pending', results: [] },
    holehe: { status: 'pending', results: [] },
    ipapi: { status: 'pending', results: [] },
    hunter: { status: 'locked', results: [] },
    numverify: { status: 'locked', results: [] },
    hibp: { status: 'locked', results: [] }
  });

  const [detectedData, setDetectedData] = useState({
    emails: [],
    usernames: [],
    phones: [],
    locations: [],
    ips: []
  });

  const [pivotingQueue, setPivotingQueue] = useState([]);
  const [aiInsights, setAiInsights] = useState([]);
  const [connections, setConnections] = useState([]);

  const startInvestigation = async () => {
    setIsInvestigating(true);
    setProgress(0);
    setActiveSection('findings');
    setAiInsights([]);
    
    setAiInsights(prev => [...prev, {
      type: 'info',
      title: '🤖 Investigación iniciada',
      message: 'Analizando datos iniciales y preparando estrategia de búsqueda...',
      timestamp: new Date()
    }]);
    
    const tools = ['sherlock', 'holehe', 'ipapi'];
    let currentProgress = 0;
    
    for (let tool of tools) {
      setInvestigationResults(prev => ({
        ...prev,
        [tool]: { status: 'loading', results: [] }
      }));
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockResults = {
        sherlock: [
          { platform: 'Instagram', username: '@mariagz_design', url: 'https://instagram.com/mariagz_design' },
          { platform: 'GitHub', username: 'mariagz', url: 'https://github.com/mariagz' },
          { platform: 'Behance', username: 'mariagonzalez', url: 'https://behance.net/mariagonzalez' },
          { platform: 'Dribbble', username: 'mary_designs', url: 'https://dribbble.com/mary_designs' }
        ],
        holehe: [
          { email: 'maria.gonzalez@email.com', platforms: ['Instagram', 'Facebook', 'Twitter', 'LinkedIn', 'Pinterest', 'Spotify', 'Netflix', 'Adobe'] },
          { email: 'm.gonzalez.designer@gmail.com', platforms: ['GitHub', 'Behance', 'Dribbble', 'Figma'] }
        ],
        ipapi: [
          { ip: '189.xxx.xxx.xxx', city: 'Coatzacoalcos', region: 'Veracruz', country: 'Mexico', isp: 'Telmex' }
        ]
      };
      
      setInvestigationResults(prev => ({
        ...prev,
        [tool]: { status: 'completed', results: mockResults[tool] || [] }
      }));

      if (tool === 'sherlock') {
        const usernames = mockResults[tool].map(r => r.username);
        setDetectedData(prev => ({
          ...prev,
          usernames: [...prev.usernames, ...usernames]
        }));

        setAiInsights(prev => [...prev, {
          type: 'pattern',
          title: '🔍 Patrón de usernames detectado',
          message: `El target usa consistentemente variaciones de "mariagz" y "mary_designs". Recomiendo buscar estas variaciones en plataformas de contenido adulto.`,
          timestamp: new Date()
        }]);
      }

      if (tool === 'holehe') {
        const emails = mockResults[tool].map(r => r.email);
        setDetectedData(prev => ({
          ...prev,
          emails: [...prev.emails, ...emails]
        }));

        setAiInsights(prev => [...prev, {
          type: 'success',
          title: '✅ Email secundario descubierto',
          message: `Detectado email profesional "m.gonzalez.designer@gmail.com" usado en plataformas de diseño. Esto sugiere actividad freelance.`,
          timestamp: new Date()
        }]);
      }

      if (tool === 'ipapi') {
        setDetectedData(prev => ({
          ...prev,
          locations: [...prev.locations, mockResults[tool][0]]
        }));

        setAiInsights(prev => [...prev, {
          type: 'action',
          title: '📍 Ubicación confirmada - Siguiente paso',
          message: `Target ubicado en Coatzacoalcos, Veracruz. Recomiendo buscar cámaras públicas en radio de 5km usando Shodan/Insecam.`,
          timestamp: new Date()
        }]);
      }

      if (tool === 'holehe') {
        setAiInsights(prev => [...prev, {
          type: 'warning',
          title: '⚠️ Anomalía detectada',
          message: `El email principal está registrado en 8 plataformas mientras el secundario solo en 4. Esto sugiere compartimentación intencional entre vida personal y profesional.`,
          timestamp: new Date()
        }]);
      }
      
      currentProgress += 33.33;
      setProgress(Math.min(currentProgress, 100));
    }
    
    const total = mockResults.sherlock.length + mockResults.holehe.length + mockResults.ipapi.length;
    setTotalFindings(total);

    setAiInsights(prev => [...prev, {
      type: 'conclusion',
      title: '🎯 Análisis completado - Conclusiones',
      message: `Investigación básica completada con ${total} hallazgos. El target tiene una huella digital activa en diseño UI/UX. Se detectó patrón de nombres consistente. RECOMENDACIÓN: Ejecutar búsqueda en plataformas de contenido adulto con variaciones de username detectadas.`,
      timestamp: new Date()
    }]);
    
    setIsInvestigating(false);
    setProgress(100);
  };

  const toggleSection = (section) => {
    setCollapsedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const sections = [
    { id: 'input', icon: User, label: 'Datos Target', color: '#00d4ff', findings: 0 },
    { id: 'spiderfoot', icon: Network, label: 'SpiderFoot Auto', color: '#ff7849', findings: 0 },
    { id: 'local-tools', icon: Settings, label: 'Herramientas Locales', color: '#00d4ff', findings: 0 },
    { id: 'cameras', icon: Eye, label: 'Vigilancia Geográfica', color: '#ff7849', findings: 0 },
    { id: 'adult-dating', icon: AlertCircle, label: 'Contenido Adulto & Citas', color: '#00d4ff', findings: 0 },
    { id: 'timeline', icon: Clock, label: 'Timeline', color: '#ff7849', findings: 0 },
    { id: 'graph', icon: Network, label: 'Relaciones', color: '#00d4ff', findings: 0 },
    { id: 'findings', icon: Search, label: 'Hallazgos', color: '#ff7849', findings: totalFindings },
    { id: 'stats', icon: TrendingUp, label: 'Estadísticas', color: '#00d4ff', findings: 0 },
    { id: 'ai', icon: Zap, label: 'AI Assistant', color: '#ff7849', findings: 0 },
    { id: 'report', icon: FileText, label: 'Reporte', color: '#00d4ff', findings: 0 }
  ];

  const osintTools = [
    { 
      id: 'sherlock', 
      name: 'Sherlock', 
      description: 'Búsqueda de usernames en 300+ plataformas',
      icon: Search,
      status: 'available',
      color: '#00d4ff',
      isFree: true
    },
    { 
      id: 'holehe', 
      name: 'Holehe', 
      description: 'Verificación de emails en 120+ servicios',
      icon: Mail,
      status: 'available',
      color: '#00d4ff',
      isFree: true
    },
    { 
      id: 'ipapi', 
      name: 'IP Geolocation', 
      description: 'Geolocalización y datos de IP',
      icon: MapPin,
      status: 'available',
      color: '#00d4ff',
      isFree: true
    },
    { 
      id: 'hunter', 
      name: 'Hunter.io', 
      description: 'Verificación y búsqueda de emails',
      icon: Mail,
      status: 'available',
      color: '#00ff88',
      isFree: true,
      quota: {
        used: hunterQuota.used,
        total: hunterQuota.total,
        remaining: remaining,
        resetDays: getRemainingDays()
      }
    },
    { 
      id: 'numverify', 
      name: 'Numverify', 
      description: 'Validación internacional de teléfonos',
      icon: Phone,
      status: apiKeys.numverify ? 'available' : 'locked',
      color: '#ff7849',
      requiresKey: true
    },
    { 
      id: 'hibp', 
      name: 'Have I Been Pwned', 
      description: 'Detección de data breaches',
      icon: AlertCircle,
      status: apiKeys.hibp ? 'available' : 'locked',
      color: '#ff7849',
      requiresKey: true
    }
  ];

  return (
    <div className="min-h-screen text-white font-sans" style={{
      background: 'linear-gradient(135deg, #0a0e14 0%, #1a2332 50%, #0f1419 100%)',
      backgroundAttachment: 'fixed'
    }}>
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`
      }} />

      {showQuotaAlert && remaining <= 10 && remaining > 0 && (
        <div className="fixed top-24 right-8 z-50 animate-pulse">
          <div className="p-4 rounded-xl max-w-sm" style={{
            background: 'linear-gradient(135deg, rgba(255, 170, 0, 0.95) 0%, rgba(255, 120, 73, 0.95) 100%)',
            border: '2px solid #ffaa00',
            boxShadow: '0 0 40px rgba(255, 170, 0, 0.6)'
          }}>
            <div className="flex items-start gap-3">
              <AlertCircle size={24} className="text-white flex-shrink-0 mt-1" />
              <div className="flex-1">
                <div className="font-bold text-white mb-1">⚠️ Pocas búsquedas restantes</div>
                <div className="text-sm text-white mb-2">
                  Solo te quedan <strong>{remaining} búsquedas</strong> de Hunter.io este mes.
                </div>
                <div className="text-xs text-white opacity-80">
                  🔄 Se resetea en {getRemainingDays()} días
                </div>
              </div>
              <button 
                onClick={() => setShowQuotaAlert(false)}
                className="text-white hover:bg-white/20 rounded p-1 transition-all"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0, 0, 0, 0.8)' }}>
          <div className="w-full max-w-2xl rounded-2xl p-8 relative" style={{
            background: 'linear-gradient(135deg, #1a2332 0%, #141c28 100%)',
            border: '2px solid rgba(0, 212, 255, 0.5)',
            boxShadow: '0 0 60px rgba(0, 212, 255, 0.4)'
          }}>
            <button 
              onClick={() => setShowSettings(false)}
              className="absolute top-4 right-4 p-2 rounded-lg transition-all hover:bg-red-500/20"
            >
              <X size={24} style={{ color: '#ff7849' }} />
            </button>

            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Settings size={32} style={{ color: '#00d4ff' }} />
              Configuración de APIs
            </h2>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>
                  Hunter.io API Key
                </label>
                <input 
                  type="password"
                  value={apiKeys.hunter}
                  onChange={(e) => setApiKeys({...apiKeys, hunter: e.target.value})}
                  placeholder="Ingresa tu API key de Hunter.io"
                  className="w-full rounded-xl py-3 px-4 text-base text-white"
                  style={{
                    background: 'rgba(10, 14, 20, 0.8)',
                    border: '2px solid rgba(0, 212, 255, 0.3)'
                  }}
                />
                <a href="https://hunter.io/api" target="_blank" rel="noopener noreferrer" className="text-sm mt-1 block" style={{ color: '#00d4ff' }}>
                  → Obtener API Key (50 búsquedas gratis/mes)
                </a>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>
                  Numverify API Key
                </label>
                <input 
                  type="password"
                  value={apiKeys.numverify}
                  onChange={(e) => setApiKeys({...apiKeys, numverify: e.target.value})}
                  placeholder="Ingresa tu API key de Numverify"
                  className="w-full rounded-xl py-3 px-4 text-base text-white"
                  style={{
                    background: 'rgba(10, 14, 20, 0.8)',
                    border: '2px solid rgba(0, 212, 255, 0.3)'
                  }}
                />
                <a href="https://numverify.com" target="_blank" rel="noopener noreferrer" className="text-sm mt-1 block" style={{ color: '#00d4ff' }}>
                  → Obtener API Key (250 validaciones gratis/mes)
                </a>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>
                  Have I Been Pwned API Key
                </label>
                <input 
                  type="password"
                  value={apiKeys.hibp}
                  onChange={(e) => setApiKeys({...apiKeys, hibp: e.target.value})}
                  placeholder="Ingresa tu API key de HIBP"
                  className="w-full rounded-xl py-3 px-4 text-base text-white"
                  style={{
                    background: 'rgba(10, 14, 20, 0.8)',
                    border: '2px solid rgba(0, 212, 255, 0.3)'
                  }}
                />
                <a href="https://haveibeenpwned.com/API/Key" target="_blank" rel="noopener noreferrer" className="text-sm mt-1 block" style={{ color: '#00d4ff' }}>
                  → Obtener API Key ($3.50 USD/mes)
                </a>
              </div>

              <button 
                onClick={() => setShowSettings(false)}
                className="w-full py-3 rounded-xl font-semibold transition-all hover:scale-102"
                style={{
                  background: 'linear-gradient(135deg, #00d4ff 0%, #0088cc 100%)',
                  boxShadow: '0 0 30px rgba(0, 212, 255, 0.5)'
                }}
              >
                Guardar Configuración
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed left-0 top-0 h-full w-80 z-40" style={{
        background: 'linear-gradient(180deg, #1a2332 0%, #141c28 100%)',
        borderRight: '3px solid rgba(0, 212, 255, 0.5)',
        boxShadow: '0 0 50px rgba(0, 212, 255, 0.3), inset 0 0 100px rgba(0, 212, 255, 0.05)'
      }}>
        <div className="p-8 border-b-2" style={{ borderColor: 'rgba(0, 212, 255, 0.3)' }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center relative" style={{
              background: 'linear-gradient(135deg, #ff7849 0%, #00d4ff 100%)',
              boxShadow: '0 0 40px rgba(255, 120, 73, 0.6), 0 0 60px rgba(0, 212, 255, 0.4)'
            }}>
              <Search size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">
                OSINT Hub
              </h1>
              <p className="text-sm" style={{ color: 'rgba(232, 240, 247, 0.6)' }}>Intelligence Dashboard</p>
            </div>
          </div>

          <div className="p-4 rounded-xl relative overflow-hidden" style={{
            background: 'linear-gradient(135deg, rgba(255, 120, 73, 0.2) 0%, rgba(0, 212, 255, 0.2) 100%)',
            border: '2px solid rgba(255, 120, 73, 0.4)',
            boxShadow: '0 0 30px rgba(255, 120, 73, 0.3)'
          }}>
            <div className="text-sm mb-1" style={{ color: 'rgba(232, 240, 247, 0.7)' }}>Total de Hallazgos</div>
            <div className="flex items-center justify-between">
              <div className="text-4xl font-bold" style={{ color: '#ff7849' }}>{totalFindings}</div>
              <AlertCircle size={32} style={{ color: '#ff7849', opacity: 0.5 }} />
            </div>
          </div>
        </div>

        <nav className="p-6 space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 350px)' }}>
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className="w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden"
                style={{
                  background: isActive ? 'rgba(42, 54, 71, 0.8)' : 'transparent',
                  border: `2px solid ${isActive ? section.color : 'transparent'}`,
                  boxShadow: isActive ? `0 0 30px ${section.color}40, inset 0 0 20px ${section.color}20` : 'none'
                }}
              >
                {isActive && (
                  <div className="absolute inset-0 opacity-30" style={{
                    background: `linear-gradient(90deg, transparent 0%, ${section.color}40 50%, transparent 100%)`,
                    animation: 'pulse 2s ease-in-out infinite'
                  }} />
                )}
                
                <Icon 
                  size={24} 
                  style={{ color: isActive ? section.color : 'rgba(232, 240, 247, 0.7)' }}
                  className="transition-all duration-300 relative z-10"
                />
                <span className="text-base font-medium transition-all duration-300 relative z-10 flex-1 text-left" style={{
                  color: isActive ? 'white' : 'rgba(232, 240, 247, 0.7)'
                }}>
                  {section.label}
                </span>
                
                {section.findings > 0 && (
                  <div 
                    className="px-3 py-1 rounded-lg text-xs font-bold relative z-10"
                    style={{
                      backgroundColor: section.color,
                      color: section.color === '#00d4ff' ? '#0a0e14' : 'white',
                      boxShadow: `0 0 15px ${section.color}`,
                      border: `1px solid ${section.color}`
                    }}
                  >
                    {section.findings}
                  </div>
                )}

                {isActive && (
                  <div 
                    className="w-3 h-3 rounded-full relative z-10"
                    style={{ 
                      backgroundColor: section.color, 
                      boxShadow: `0 0 15px ${section.color}`,
                      animation: 'pulse 2s ease-in-out infinite'
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t-2" style={{ borderColor: 'rgba(0, 212, 255, 0.3)' }}>
          <div className="rounded-xl p-4 relative overflow-hidden" style={{
            background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(255, 120, 73, 0.15) 100%)',
            border: '2px solid rgba(0, 212, 255, 0.3)',
            boxShadow: '0 0 30px rgba(0, 212, 255, 0.2)'
          }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full animate-pulse" style={{
                backgroundColor: '#00d4ff',
                boxShadow: '0 0 15px #00d4ff'
              }} />
              <span className="text-sm font-medium text-white">Sistema Activo</span>
            </div>
            <div className="text-sm" style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
              {osintTools.filter(t => t.status === 'available').length} herramientas activas
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setShowSettings(true)}
        className="fixed top-8 right-8 p-4 rounded-xl transition-all hover:scale-110 z-50"
        style={{
          background: 'linear-gradient(135deg, #1a2332 0%, #141c28 100%)',
          border: '2px solid rgba(0, 212, 255, 0.5)',
          boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)'
        }}
      >
        <Settings size={24} style={{ color: '#00d4ff' }} />
      </button>

      <div className="ml-80 p-10 bg-[#0f1419]">
        <div className="mb-10 p-8 rounded-2xl relative overflow-hidden" style={{
          background: 'linear-gradient(135deg, rgba(26, 35, 50, 0.8) 0%, rgba(20, 28, 40, 0.8) 100%)',
          border: '2px solid rgba(0, 212, 255, 0.4)',
          boxShadow: '0 0 50px rgba(0, 212, 255, 0.2)'
        }}>
          <div className="absolute top-0 left-0 w-full h-1" style={{
            background: 'linear-gradient(90deg, transparent 0%, #ff7849 20%, #ff7849 80%, transparent 100%)',
            boxShadow: '0 0 20px #ff7849'
          }} />
          
          <div className="absolute bottom-0 left-0 w-full h-1" style={{
            background: 'linear-gradient(90deg, transparent 0%, #00d4ff 20%, #00d4ff 80%, transparent 100%)',
            boxShadow: '0 0 20px #00d4ff'
          }} />

          <div className="flex items-center justify-between">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-3 text-white">Investigación OSINT</h2>
              <p className="text-base" style={{ color: 'rgba(232, 240, 247, 0.7)' }}>Ingresa los datos conocidos y deja que el sistema haga el resto</p>
            </div>
            <div className="flex gap-4 relative z-10">
              <div className="rounded-xl px-6 py-4 min-w-[130px]" style={{
                background: 'rgba(42, 54, 71, 0.6)',
                border: '2px solid #ff7849',
                boxShadow: '0 0 40px rgba(255, 120, 73, 0.4)'
              }}>
                <div className="text-sm mb-1" style={{ color: 'rgba(232, 240, 247, 0.7)' }}>Hallazgos</div>
                <div className="text-4xl font-bold" style={{ color: '#ff7849' }}>{totalFindings}</div>
              </div>
              <div className="rounded-xl px-6 py-4 min-w-[130px]" style={{
                background: 'rgba(42, 54, 71, 0.6)',
                border: '2px solid #00d4ff',
                boxShadow: '0 0 40px rgba(0, 212, 255, 0.4)'
              }}>
                <div className="text-sm mb-1" style={{ color: 'rgba(232, 240, 247, 0.7)' }}>Fuentes</div>
                <div className="text-4xl font-bold" style={{ color: '#00d4ff' }}>
                  {osintTools.filter(t => t.status === 'available').length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {isInvestigating && (
          <div className="mb-10 p-6 rounded-2xl" style={{
            background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(255, 120, 73, 0.15) 100%)',
            border: '2px solid rgba(0,212, 255, 0.4)',
            boxShadow: '0 0 40px rgba(0, 212, 255, 0.2)'
          }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-semibold">🔍 Investigación en progreso...</span>
              <span className="text-2xl font-bold" style={{ color: '#00d4ff' }}>{Math.round(progress)}%</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{
              background: 'rgba(10, 14, 20, 0.6)',
              border: '2px solid rgba(0, 212, 255, 0.3)'
            }}>
              <div 
                className="h-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #ff7849 0%, #00d4ff 100%)',
                  boxShadow: '0 0 20px rgba(0, 212, 255, 0.8)'
                }}
              />
            </div>
          </div>
        )}

        {activeSection === 'input' && !isInvestigating && (
          <div className="mb-10">
            <button 
              onClick={startInvestigation}
              className="w-full p-6 rounded-2xl font-bold text-xl transition-all duration-300 hover:scale-102 flex items-center justify-center gap-4"
              style={{
                background: 'linear-gradient(135deg, #ff7849 0%, #00d4ff 100%)',
                boxShadow: '0 0 50px rgba(255, 120, 73, 0.5), 0 0 50px rgba(0, 212, 255, 0.5)',
                border: '2px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <Play size={32} />
              Iniciar Investigación OSINT
            </button>
          </div>
        )}

        {activeSection === 'input' && (
          <div className="space-y-8">
            <div className="bg-[#1a2332] backdrop-blur-sm border-2 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl" style={{ borderColor: '#00d4ff', boxShadow: '0 0 40px #00d4ff40' }}>
              <div className="flex items-center justify-between p-6 cursor-pointer border-b-2" style={{ borderColor: '#00d4ff60', background: 'rgba(42, 54, 71, 0.4)' }}>
                <h3 className="font-bold text-xl" style={{ color: '#00d4ff' }}>Datos Iniciales del Target - Agregar información conocida</h3>
              </div>
              <div className="p-8">
                <div className="mb-6 p-4 rounded-xl" style={{
                  background: 'rgba(0, 212, 255, 0.1)',
                  border: '2px dashed rgba(0, 212, 255, 0.3)'
                }}>
                  <p className="text-sm" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>
                    💡 <strong>Instrucción:</strong> Completa los campos con la información que ya conoces. 
                    El sistema completará automáticamente los datos faltantes durante la investigación.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-3 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>Nombre Completo</label>
                    <div className="relative">
                      <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: '#00d4ff' }} />
                      <input type="text" placeholder="Ej: María González López" className="w-full rounded-xl py-3 pl-12 pr-4 text-base text-white transition-all placeholder-gray-500" style={{ background: 'rgba(10, 14, 20, 0.8)', border: '2px solid rgba(0, 212, 255, 0.3)', outline: 'none' }} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-3 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>Alias/Username</label>
                    <div className="relative">
                      <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: '#00d4ff' }} />
                      <input type="text" placeholder="Ej: @mariagz_design" className="w-full rounded-xl py-3 pl-12 pr-4 text-base text-white transition-all placeholder-gray-500" style={{ background: 'rgba(10, 14, 20, 0.8)', border: '2px solid rgba(0, 212, 255, 0.3)', outline: 'none' }} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-3 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>Email Principal</label>
                    <div className="relative">
                      <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: '#00d4ff' }} />
                      <input type="text" placeholder="Ej: correo@ejemplo.com" className="w-full rounded-xl py-3 pl-12 pr-4 text-base text-white transition-all placeholder-gray-500" style={{ background: 'rgba(10, 14, 20, 0.8)', border: '2px solid rgba(0, 212, 255, 0.3)', outline: 'none' }} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-3 block" style={{ color: 'rgba(232, 240, 247, 0.8)' }}>Teléfono</label>
                    <div className="relative">
                      <Phone size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: '#00d4ff' }} />
                      <input type="text" placeholder="Ej: +52 924 XXX XXXX" className="w-full rounded-xl py-3 pl-12 pr-4 text-base text-white transition-all placeholder-gray-500" style={{ background: 'rgba(10, 14, 20, 0.8)', border: '2px solid rgba(0, 212, 255, 0.3)', outline: 'none' }} />
                    </div>
                  </div>
                </div>

                <button className="w-full mt-6 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-102 flex items-center justify-center gap-2" style={{
                  background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(0, 212, 255, 0.1) 100%)',
                  border: '2px dashed #00d4ff',
                  color: '#00d4ff'
                }}>
                  <span className="text-2xl">+</span>
                  Agregar Campo Personalizado
                </button>
              </div>
            </div>

            <div className="bg-[#1a2332] backdrop-blur-sm border-2 rounded-2xl overflow-hidden" style={{ borderColor: '#ff7849', boxShadow: '0 0 40px #ff784940' }}>
              <div className="flex items-center justify-between p-6 border-b-2" style={{ borderColor: '#ff784960', background: 'rgba(42, 54, 71, 0.4)' }}>
                <h3 className="font-bold text-xl" style={{ color: '#ff7849' }}>Herramientas OSINT Disponibles</h3>
              </div>
              <div className="p-8">
                <div className="mb-6 p-4 rounded-xl" style={{
                  background: 'rgba(0, 255, 136, 0.1)',
                  border: '2px solid rgba(0, 255, 136, 0.3)'
                }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold mb-1" style={{ color: '#00ff88' }}>
                        💚 Hunter.io - GRATIS activado
                      </p>
                      <p className="text-xs" style={{ color: 'rgba(232, 240, 247, 0.7)' }}>
                        50 búsquedas mensuales sin tarjeta de crédito
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold" style={{ color: getQuotaColor(remaining) }}>
                        {remaining}/{hunterQuota.total}
                      </div>
                      <div className="text-xs" style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
                        🔄 Resetea en {getRemainingDays()} días
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 h-2 rounded-full overflow-hidden" style={{
                    background: 'rgba(10, 14, 20, 0.6)',
                    border: '1px solid rgba(0, 255, 136, 0.3)'
                  }}>
                    <div 
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${(remaining / hunterQuota.total) * 100}%`,
                        background: `linear-gradient(90deg, ${getQuotaColor(remaining)} 0%, ${getQuotaColor(remaining)}80 100%)`,
                        boxShadow: `0 0 10px ${getQuotaColor(remaining)}`
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {osintTools.map(tool => {
                    const Icon = tool.icon;
                    const isLocked = tool.status === 'locked';
                    const isOutOfQuota = tool.quota && tool.quota.remaining <= 0;
                    return (
                      <div 
                        key={tool.id}
                        className="p-5 rounded-xl transition-all relative overflow-hidden"
                        style={{
                          background: (isLocked || isOutOfQuota) ? 'rgba(42, 54, 71, 0.3)' : 'rgba(42, 54, 71, 0.6)',
                          border: `2px solid ${(isLocked || isOutOfQuota) ? 'rgba(255, 255, 255, 0.1)' : tool.color}`,
                          boxShadow: (isLocked || isOutOfQuota) ? 'none' : `0 0 20px ${tool.color}30`,
                          opacity: (isLocked || isOutOfQuota) ? 0.5 : 1,
                          cursor: (isLocked || isOutOfQuota) ? 'not-allowed' : 'default'
                        }}
                      >
                        {isLocked && (
                          <div className="absolute top-2 right-2">
                            <Lock size={20} style={{ color: '#ff7849' }} />
                          </div>
                        )}
                        
                        {tool.isFree && !isLocked && (
                          <div className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold" style={{
                            background: tool.quota ? getQuotaColor(tool.quota.remaining) : '#00ff88',
                            color: 'white'
                          }}>
                            GRATIS
                          </div>
                        )}

                        <Icon size={32} style={{ color: (isLocked || isOutOfQuota) ? '#666' : tool.color }} className="mb-3" />
                        <h4 className="font-bold mb-1" style={{ color: (isLocked || isOutOfQuota) ? '#888' : 'white' }}>
                          {tool.name}
                        </h4>
                        <p className="text-xs mb-3" style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
                          {tool.description}
                        </p>

                        {tool.quota && (
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs" style={{ color: 'rgba(232, 240, 247, 0.7)' }}>
                                Búsquedas restantes
                              </span>
                              <span className="text-xs font-bold" style={{ color: getQuotaColor(tool.quota.remaining) }}>
                                {tool.quota.remaining}
                              </span>
                            </div>
                            <div className="h-1 rounded-full overflow-hidden" style={{
                              background: 'rgba(10, 14, 20, 0.8)'
                            }}>
                              <div 
                                className="h-full transition-all duration-300"
                                style={{
                                  width: `${(tool.quota.remaining / tool.quota.total) * 100}%`,
                                  background: getQuotaColor(tool.quota.remaining)
                                }}
                              />
                            </div>
                            <div className="text-xs mt-1" style={{ color: 'rgba(232, 240, 247, 0.5)' }}>
                              🔄 Resetea en {tool.quota.resetDays} días
                            </div>
                          </div>
                        )}

                        {isLocked && (
                          <div className="text-xs font-semibold px-3 py-1 rounded-lg inline-block" style={{
                            background: 'rgba(255, 120, 73, 0.2)',
                            color: '#ff7849',
                            border: '1px solid rgba(255, 120, 73, 0.4)'
                          }}>
                            🔒 Requiere API Key
                          </div>
                        )}
                        
                        {isOutOfQuota && (
                          <div className="text-xs font-semibold px-3 py-1 rounded-lg inline-block" style={{
                            background: 'rgba(255, 68, 68, 0.2)',
                            color: '#ff4444',
                            border: '1px solid rgba(255, 68, 68, 0.4)'
                          }}>
                            ⚠️ Sin búsquedas disponibles
                          </div>
                        )}
                        
                        {!isLocked && !isOutOfQuota && (
                          <div className="text-xs font-semibold px-3 py-1 rounded-lg inline-block" style={{
                            background: `${tool.color}20`,
                            color: tool.color,
                            border: `1px solid ${tool.color}40`
                          }}>
                            ✓ Disponible
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'findings' && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#00d4ff' }}>
              Ejecuta "Iniciar Investigación" para ver hallazgos
            </h2>
            <p style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
              Los resultados aparecerán aquí cuando completes una búsqueda
            </p>
          </div>
        )}

        {activeSection === 'ai' && (
          <div className="text-center py-20">
            <Zap size={64} style={{ color: '#ff7849', opacity: 0.3 }} className="mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#ff7849' }}>
              AI Assistant se activará durante la investigación
            </h2>
            <p style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
              El análisis inteligente aparecerá aquí
            </p>
          </div>
        )}

        {activeSection === 'graph' && (
          <div className="text-center py-20">
            <Network size={64} style={{ color: '#00d4ff', opacity: 0.3 }} className="mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#00d4ff' }}>
              Mind Map se generará con los hallazgos
            </h2>
            <p style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
              La visualización de relaciones aparecerá aquí
            </p>
          </div>
        )}

        {activeSection === 'report' && (
          <div className="text-center py-20">
            <FileText size={64} style={{ color: '#00d4ff', opacity: 0.3 }} className="mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#00d4ff' }}>
              Reporte se generará automáticamente
            </h2>
            <p style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
              El reporte consolidado aparecerá aquí
            </p>
          </div>
        )}

        {['spiderfoot', 'local-tools', 'cameras', 'adult-dating', 'timeline', 'stats'].includes(activeSection) && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#00d4ff' }}>
              Sección en desarrollo
            </h2>
            <p style={{ color: 'rgba(232, 240, 247, 0.6)' }}>
              Esta funcionalidad estará disponible próximamente
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OSINTDashboard;  
