import React, { useState, useEffect } from 'react';
import { User, UserRole, MedicalCase, Notification, CITY_COORDINATES, DISEASE_OPTIONS } from './types';
import { INITIAL_CASES, INITIAL_NOTIFICATIONS } from './services/mockData';
import Login from './components/Login'; // Will define inline for single file structure compatibility logic
import Dashboard from './components/Dashboard';
import Reports from './components/Reports';
import Map from './components/Map';
import Notifications from './components/Notifications';
import jsPDF from 'jspdf';
import { 
  LayoutDashboard, Map as MapIcon, FileText, Bell, 
  User as UserIcon, LogOut, Sun, Moon, Briefcase 
} from 'lucide-react';

// --- Login Component Inline (for Simplicity in XML structure) ---
interface LoginProps {
  onLogin: (user: User) => void;
}
const LoginScreen: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);
  const [username, setUsername] = useState('admin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      username,
      role,
      name: username.charAt(0).toUpperCase() + username.slice(1)
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-epi-dark to-epi-medium flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ActivityIcon size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Sistema Epidemiológico</h1>
          <p className="text-gray-500 dark:text-gray-400">Acesso Restrito</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Usuário</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Senha</label>
            <input 
              type="password" 
              value="password"
              readOnly
              className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Perfil (Simulação)</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 border"
            >
              <option value={UserRole.ADMIN}>Administrador</option>
              <option value={UserRole.DOCTOR}>Médico</option>
              <option value={UserRole.SECRETARY}>Secretaria</option>
            </select>
          </div>
          <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Entrar no Sistema
          </button>
        </form>
      </div>
    </div>
  );
};
import { Activity as ActivityIcon } from 'lucide-react';

// --- Main App ---

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'map' | 'reports' | 'notifications'>('dashboard');
  const [cases, setCases] = useState<MedicalCase[]>(INITIAL_CASES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleAddCase = (newCase: MedicalCase) => {
    setCases(prev => [newCase, ...prev]);
    // Simulate auto-alert if case is severe (mock logic)
    if (Math.random() > 0.5) {
      const alert: Notification = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        message: `Novo caso de ${newCase.disease} registrado em ${newCase.city}.`,
        read: false
      };
      setNotifications(prev => [alert, ...prev]);
    }
  };

  const handleSimulateNotification = () => {
    const cities = Object.keys(CITY_COORDINATES);
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomDisease = DISEASE_OPTIONS[Math.floor(Math.random() * DISEASE_OPTIONS.length)];
    
    const newNotif: Notification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      message: `Surto suspeito de ${randomDisease} detectado em ${randomCity}. Equipes alertadas.`,
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const generateExecutiveReport = () => {
    // We use window.print() as a robust way to capture the dashboard state for the "Executive Report"
    // In a real app, we might use server-side generation or html2canvas + jspdf
    const originalTitle = document.title;
    document.title = `Relatorio_Executivo_${new Date().toISOString().slice(0,10)}`;
    window.print();
    document.title = originalTitle;
  };

  if (!user) {
    return <LoginScreen onLogin={setUser} />;
  }

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard cases={cases} />;
      case 'map': return <Map cases={cases} />;
      case 'reports': return <Reports cases={cases} role={user.role} onAddCase={handleAddCase} />;
      case 'notifications': return <Notifications notifications={notifications} onSimulate={handleSimulateNotification} />;
      default: return <Dashboard cases={cases} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden transition-colors duration-200">
      {/* Sidebar */}
      <aside className="w-64 bg-epi-dark text-white flex flex-col shadow-xl print:hidden">
        <div className="p-6 flex items-center gap-3 border-b border-blue-900">
          <ActivityIcon className="text-blue-400" />
          <span className="font-bold text-lg tracking-wide">SecretMed</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-blue-800'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'reports' ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-blue-800'}`}
          >
            <FileText size={20} /> Relatórios
          </button>
          <button 
            onClick={() => setActiveTab('map')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'map' ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-blue-800'}`}
          >
            <MapIcon size={20} /> Mapa
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'notifications' ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-blue-800'}`}
          >
            <div className="relative">
              <Bell size={20} />
              {notifications.length > 0 && <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>}
            </div>
             Notificações
          </button>
        </nav>

        <div className="p-4 border-t border-blue-900">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-blue-300 truncate">{user.role}</p>
              </div>
           </div>
           <button onClick={() => setUser(null)} className="w-full flex items-center gap-2 text-sm text-red-300 hover:text-red-100 transition">
             <LogOut size={16} /> Sair
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm z-10 p-4 flex justify-between items-center print:hidden">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white capitalize">
            {activeTab === 'dashboard' ? 'Visão Geral' : activeTab}
          </h2>
          
          <div className="flex items-center gap-4">
            {activeTab === 'dashboard' && (
              <button 
                onClick={generateExecutiveReport}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-sm transition"
              >
                <Briefcase size={16} /> Relatório Executivo
              </button>
            )}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-auto p-6 relative">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;