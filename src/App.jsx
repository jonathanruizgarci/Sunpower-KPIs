import React, { useState } from 'react';
import { 
  Clock, CheckCircle, Wrench, Activity, 
  ArrowDown, PlusCircle, Sun, Moon, X, Save, Menu
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

// --- DATOS INICIALES (Simulados) ---
const initialData = [
  { mes: 'Ene', ciclo: 130, otif: 82, retrabajo: 16 },
  { mes: 'Feb', ciclo: 125, otif: 85, retrabajo: 14 },
  { mes: 'Mar', ciclo: 128, otif: 84, retrabajo: 15 },
  { mes: 'Abr', ciclo: 115, otif: 88, retrabajo: 12 },
  { mes: 'May', ciclo: 110, otif: 89, retrabajo: 11 },
  { mes: 'Jun', ciclo: 105, otif: 91, retrabajo: 9 }, // Valor actual simulado
];

// --- COMPONENTE DASHBOARD INTERACTIVO ---
const DashboardInteractive = () => {
  // Estados
  const [darkMode, setDarkMode] = useState(true);
  const [data, setData] = useState(initialData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Estado para el formulario de nuevo KPI
  const [newEntry, setNewEntry] = useState({
    mes: '',
    ciclo: '',
    otif: '',
    retrabajo: ''
  });

  // Calcular últimos valores para las tarjetas (KPIs actuales)
  const current = data[data.length - 1];

  // Función para manejar el cambio de tema
  const toggleTheme = () => setDarkMode(!darkMode);

  // Función para guardar nuevo dato
  const handleSave = (e) => {
    e.preventDefault();
    if (!newEntry.mes || !newEntry.ciclo) return; // Validación simple
    
    setData([...data, {
      mes: newEntry.mes,
      ciclo: Number(newEntry.ciclo),
      otif: Number(newEntry.otif),
      retrabajo: Number(newEntry.retrabajo)
    }]);
    
    setIsModalOpen(false);
    setNewEntry({ mes: '', ciclo: '', otif: '', retrabajo: '' });
  };

  // Clases dinámicas según tema
  const bgMain = darkMode ? 'bg-[#0f1219]' : 'bg-gray-100';
  const textMain = darkMode ? 'text-white' : 'text-gray-800';
  const cardBg = darkMode ? 'bg-[#1a1d2d]' : 'bg-white';
  const borderColor = darkMode ? 'border-gray-800' : 'border-gray-200';
  const subText = darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className={`min-h-screen ${bgMain} ${textMain} p-4 md:p-8 font-sans transition-colors duration-300 relative`}>
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-center mb-8">
        <div className="w-full text-center relative md:text-left">
          <h1 className="text-orange-500 font-bold text-2xl md:text-4xl tracking-wider flex justify-center md:justify-start items-center gap-2">
            <span className="w-3 h-3 bg-orange-500 rounded-full inline-block animate-pulse"></span>
            SUNPOWER CAPITAL
          </h1>
          <p className={`${subText} text-sm md:text-base mt-1`}>
            Tablero de Control Interactivo - Indicadores Clave de Desempeño
          </p>
        </div>
        
        {/* Hamburger Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-3">
            <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'} transition-all`}
            >
                {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-700" />}
            </button>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all"
            >
                <PlusCircle size={16} /> Agregar Medición
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 right-4 bg-gray-800 p-4 rounded-lg z-20">
          <div className="flex flex-col gap-4">
            <button 
                onClick={() => { toggleTheme(); setIsMenuOpen(false); }}
                className={`flex items-center gap-2 p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} transition-all`}
            >
                {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-700" />}
                Cambiar Tema
            </button>
            <button 
                onClick={() => { setIsModalOpen(true); setIsMenuOpen(false); }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all"
            >
                <PlusCircle size={16} /> Agregar Medición
            </button>
          </div>
        </div>
      )}


      {/* --- KPI CARDS SUPERIORES --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Card 1: Tiempo de Ciclo */}
        <div className={`${cardBg} rounded-xl border-t-4 border-cyan-500 p-6 shadow-lg relative overflow-hidden transition-colors duration-300`}>
          <div className="flex justify-between items-start mb-4">
            <div className="bg-cyan-500/10 w-10 h-10 rounded-lg flex items-center justify-center">
                <Clock className="text-cyan-400 w-6 h-6" />
            </div>
            {/* Sparkline chart mini */}
            <div className="h-10 w-24">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <Line type="monotone" dataKey="ciclo" stroke="#22d3ee" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
          </div>
          <h3 className={`${subText} text-xs font-semibold uppercase mb-1`}>Tiempo de Ciclo Total</h3>
          <div className={`text-4xl font-bold ${textMain} mb-1`}>{current.ciclo} <span className="text-lg font-normal text-gray-500">/ 98.5</span></div>
          <p className={`${subText} text-xs mb-4`}>días por proyecto (Último mes: {current.mes})</p>
          
          {/* Barra de Progreso */}
          <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden mb-4">
             <div className="bg-cyan-500 h-full transition-all duration-1000" style={{ width: `${(98.5 / current.ciclo) * 100}%` }}></div>
          </div>

          {/* Comparativa AS-IS vs TO-BE */}
          <div className={`flex justify-between items-end text-xs pt-3 border-t ${darkMode ? 'border-white/10' : 'border-black/10'}`}>
            <div>
              <span className={`${subText} block mb-1 font-semibold`}>AS-IS</span>
              <span className="text-red-400 font-bold">129.5 días</span>
            </div>
            <div className="text-right">
              <span className={`${subText} block mb-1 font-semibold`}>TO-BE</span>
              <span className="text-green-400 font-bold">98.5 días</span>
            </div>
            <div className="text-right">
              <span className={`${subText} block mb-1 font-semibold`}>MEJORA</span>
              <span className="text-cyan-400 font-bold">{((129.5 - current.ciclo) / 129.5 * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>

        {/* Card 2: OTIF */}
        <div className={`${cardBg} rounded-xl border-t-4 border-green-500 p-6 shadow-lg transition-colors duration-300`}>
          <div className="flex justify-between items-start mb-4">
            <div className="bg-green-500/10 w-10 h-10 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-green-400 w-6 h-6" />
            </div>
             <div className="h-10 w-24">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <Line type="monotone" dataKey="otif" stroke="#4ade80" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
          </div>
          <h3 className={`${subText} text-xs font-semibold uppercase mb-1`}>OTIF (On Time In Full)</h3>
          <div className={`text-4xl font-bold ${textMain} mb-1`}>{current.otif}% <span className="text-lg font-normal text-gray-500">/ 90%</span></div>
          <p className={`${subText} text-xs mb-4`}>entregas completas a tiempo</p>
          
          {/* Barra de Progreso */}
           <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden mb-4">
             <div className="bg-green-500 h-full transition-all duration-1000" style={{ width: `${current.otif}%` }}></div>
          </div>

           {/* Comparativa AS-IS vs TO-BE */}
           <div className={`flex justify-between items-end text-xs pt-3 border-t ${darkMode ? 'border-white/10' : 'border-black/10'}`}>
            <div>
              <span className={`${subText} block mb-1 font-semibold`}>AS-IS</span>
              <span className="text-red-400 font-bold">No medido</span>
            </div>
            <div className="text-right">
              <span className={`${subText} block mb-1 font-semibold`}>META (TO-BE)</span>
              <span className="text-green-400 font-bold">≥ 90%</span>
            </div>
            <div className="text-right">
              <span className={`${subText} block mb-1 font-semibold`}>ACTUAL</span>
              <span className="text-cyan-400 font-bold">{current.otif}%</span>
            </div>
          </div>
        </div>

        {/* Card 3: Tasa de Retrabajo */}
        <div className={`${cardBg} rounded-xl border-t-4 border-purple-500 p-6 shadow-lg transition-colors duration-300`}>
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-500/10 w-10 h-10 rounded-lg flex items-center justify-center">
                <Wrench className="text-purple-400 w-6 h-6" />
            </div>
             <div className="h-10 w-24">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <Line type="monotone" dataKey="retrabajo" stroke="#c084fc" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
          </div>
          <h3 className={`${subText} text-xs font-semibold uppercase mb-1`}>Tasa de Retrabajo</h3>
          <div className={`text-4xl font-bold ${textMain} mb-1`}>{current.retrabajo}% <span className="text-lg font-normal text-gray-500">/ 10%</span></div>
          <p className={`${subText} text-xs mb-4`}>visitas correctivas post-entrega</p>
          
          {/* Barra de Progreso */}
           <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden mb-4">
             <div className="bg-purple-500 h-full transition-all duration-1000" style={{ width: `${current.retrabajo * 3}%` }}></div>
          </div>

           {/* Comparativa AS-IS vs TO-BE */}
           <div className={`flex justify-between items-end text-xs pt-3 border-t ${darkMode ? 'border-white/10' : 'border-black/10'}`}>
            <div>
              <span className={`${subText} block mb-1 font-semibold`}>AS-IS</span>
              <span className="text-red-400 font-bold">No medido</span>
            </div>
            <div className="text-right">
              <span className={`${subText} block mb-1 font-semibold`}>META (TO-BE)</span>
              <span className="text-green-400 font-bold">≤ 10%</span>
            </div>
            <div className="text-right">
              <span className={`${subText} block mb-1 font-semibold`}>ACTUAL</span>
              <span className="text-cyan-400 font-bold">{current.retrabajo}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- GRÁFICOS Y DETALLES --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* Gráfico Principal de Evolución */}
        <div className={`${cardBg} rounded-xl p-6 border ${borderColor} shadow-lg transition-colors duration-300`}>
            <h3 className={`${textMain} font-semibold mb-6 flex items-center gap-2`}>
                <Activity size={18} className="text-blue-400"/> Evolución Histórica de KPIs
            </h3>
            <div className="h-64 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorCiclo" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#e5e7eb"} />
                        <XAxis dataKey="mes" stroke={darkMode ? "#9ca3af" : "#4b5563"} />
                        <YAxis stroke={darkMode ? "#9ca3af" : "#4b5563"} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', borderColor: darkMode ? '#374151' : '#e5e7eb', color: darkMode ? '#fff' : '#000' }}
                        />
                        <Area type="monotone" dataKey="ciclo" stroke="#06b6d4" fillOpacity={1} fill="url(#colorCiclo)" name="Días Ciclo" />
                        <Line type="monotone" dataKey="otif" stroke="#4ade80" strokeWidth={2} dot={{r:4}} name="OTIF %" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Sistema de Semáforos (Estático visualmente, dinámico por lógica) */}
        <div className={`${cardBg} rounded-xl p-6 border ${borderColor} shadow-lg transition-colors duration-300`}>
            <h3 className={`${textMain} font-semibold mb-6 flex items-center gap-2`}>
            <Activity size={18} className="text-orange-400"/> Umbrales de Desempeño
            </h3>
            
            <div className="space-y-6">
                {/* Ciclo */}
                <div>
                    <div className="flex justify-between text-xs mb-2">
                        <span className={textMain}>Tiempo de Ciclo (Actual: <span className="text-cyan-400 font-bold">{current.ciclo}</span>)</span>
                    </div>
                    <div className="flex w-full h-8 rounded-md overflow-hidden text-[10px] font-bold opacity-90">
                        <div className={`flex-1 flex items-center justify-center border-r border-black/20 ${current.ciclo < 90 ? 'bg-green-500 text-white animate-pulse' : 'bg-green-900/40 text-green-500'}`}>&lt; 90 (Óptimo)</div>
                        <div className={`flex-1 flex items-center justify-center border-r border-black/20 ${current.ciclo >= 90 && current.ciclo <= 110 ? 'bg-yellow-500 text-black animate-pulse' : 'bg-yellow-900/40 text-yellow-500'}`}>90-110 (Precaución)</div>
                        <div className={`flex-1 flex items-center justify-center ${current.ciclo > 110 ? 'bg-red-500 text-white animate-pulse' : 'bg-red-900/40 text-red-500'}`}>&gt; 110 (Crítico)</div>
                    </div>
                </div>

                {/* OTIF */}
                <div>
                    <div className="flex justify-between text-xs mb-2">
                        <span className={textMain}>OTIF (Actual: <span className="text-green-400 font-bold">{current.otif}%</span>)</span>
                    </div>
                    <div className="flex w-full h-8 rounded-md overflow-hidden text-[10px] font-bold opacity-90">
                        <div className={`flex-1 flex items-center justify-center border-r border-black/20 ${current.otif > 90 ? 'bg-green-500 text-white animate-pulse' : 'bg-green-900/40 text-green-500'}`}>&gt; 90% (Óptimo)</div>
                        <div className={`flex-1 flex items-center justify-center border-r border-black/20 ${current.otif >= 80 && current.otif <= 90 ? 'bg-yellow-500 text-black animate-pulse' : 'bg-yellow-900/40 text-yellow-500'}`}>80-90% (Precaución)</div>
                        <div className={`flex-1 flex items-center justify-center ${current.otif < 80 ? 'bg-red-500 text-white animate-pulse' : 'bg-red-900/40 text-red-500'}`}>&lt; 80% (Crítico)</div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* --- IMPACTO PROYECTADO --- */}
      <div className={`${darkMode ? 'bg-[#161925]' : 'bg-slate-200'} rounded-xl p-8 border ${borderColor} transition-colors duration-300`}>
        <h3 className={`${textMain} text-sm font-semibold mb-8 flex items-center gap-2`}>
           <ArrowDown size={16} className="rotate-45"/> Impacto Proyectado con Implementación TO-BE
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center p-4 rounded-lg hover:bg-white/5 transition-colors">
            <span className="text-4xl font-bold text-cyan-400">-31</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wide mt-1">REDUCCIÓN</span>
            <span className="text-xs text-gray-500">días de ciclo</span>
          </div>
          <div className="flex flex-col items-center p-4 rounded-lg hover:bg-white/5 transition-colors">
            <span className="text-4xl font-bold text-green-400">-8.88</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wide mt-1">REDUCCIÓN</span>
            <span className="text-xs text-gray-500">pp en VNE</span>
          </div>
          <div className="flex flex-col items-center p-4 rounded-lg hover:bg-white/5 transition-colors">
            <span className="text-4xl font-bold text-green-400">+9.07</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wide mt-1">INCREMENTO</span>
            <span className="text-xs text-gray-500">pp en VA</span>
          </div>
          <div className="flex flex-col items-center p-4 rounded-lg hover:bg-white/5 transition-colors">
            <span className="text-4xl font-bold text-orange-400">+10</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wide mt-1">CAPACIDAD ADICIONAL</span>
            <span className="text-xs text-gray-500">proyectos/año</span>
          </div>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <div className="text-center mt-8 text-[10px] text-gray-500">
        Proyecto de Estandarización BPM — SUNPOWER CAPITAL SAPI DE CV — Noviembre 2025
      </div>

      {/* --- MODAL PARA AGREGAR KPIS --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-[#1a1d2d] border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 w-full max-w-md shadow-2xl transform transition-all`}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className={`text-xl font-bold ${textMain}`}>Nueva Medición Mensual</h2>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-red-500">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                    <div>
                        <label className={`block text-xs font-medium ${subText} mb-1`}>Nombre del Mes</label>
                        <input 
                            type="text" 
                            placeholder="Ej: Jul"
                            className={`w-full p-2 rounded-lg border ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-300 text-black'} focus:ring-2 focus:ring-blue-500 outline-none`}
                            value={newEntry.mes}
                            onChange={(e) => setNewEntry({...newEntry, mes: e.target.value})}
                        />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className={`block text-xs font-medium ${subText} mb-1`}>Ciclo (Días)</label>
                            <input 
                                type="number" 
                                className={`w-full p-2 rounded-lg border ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-300 text-black'}`}
                                value={newEntry.ciclo}
                                onChange={(e) => setNewEntry({...newEntry, ciclo: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className={`block text-xs font-medium ${subText} mb-1`}>OTIF (%)</label>
                            <input 
                                type="number" 
                                className={`w-full p-2 rounded-lg border ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-300 text-black'}`}
                                value={newEntry.otif}
                                onChange={(e) => setNewEntry({...newEntry, otif: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className={`block text-xs font-medium ${subText} mb-1`}>Retrabajo (%)</label>
                            <input 
                                type="number" 
                                className={`w-full p-2 rounded-lg border ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-300 text-black'}`}
                                value={newEntry.retrabajo}
                                onChange={(e) => setNewEntry({...newEntry, retrabajo: e.target.value})}
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white py-2 rounded-lg font-bold shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                    >
                        <Save size={18} /> Guardar Registro
                    </button>
                </form>
            </div>
        </div>
      )}

    </div>
  );
};

// --- COMPONENTE PRINCIPAL APP ---
function App() {
  return (
    // El contenedor principal
    <div className="w-full min-h-screen">
      <DashboardInteractive />
    </div>
  );
}

export default App;