import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line 
} from 'recharts';
import { MedicalCase } from '../types';
import { Users, MapPin, Activity, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  cases: MedicalCase[];
}

const Dashboard: React.FC<DashboardProps> = ({ cases }) => {
  
  const kpiData = useMemo(() => {
    const totalCases = cases.length;
    const uniqueCities = new Set(cases.map(c => c.city)).size;
    
    // Sort by date to find recent trend
    const sorted = [...cases].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const last7Days = sorted.filter(c => {
      const diffTime = Math.abs(new Date().getTime() - new Date(c.date).getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    }).length;

    return { totalCases, uniqueCities, newCases: last7Days };
  }, [cases]);

  const cityData = useMemo(() => {
    const counts: Record<string, number> = {};
    cases.forEach(c => {
      counts[c.city] = (counts[c.city] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, Casos: count }));
  }, [cases]);

  const timelineData = useMemo(() => {
    const counts: Record<string, number> = {};
    cases.forEach(c => {
      counts[c.date] = (counts[c.date] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([date, count]) => ({ date, Casos: count }));
  }, [cases]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Casos Totais</p>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{kpiData.totalCases}</h3>
            </div>
            <Users className="text-blue-500 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Municípios Afetados</p>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{kpiData.uniqueCities}</h3>
            </div>
            <MapPin className="text-green-500 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Novos (7 dias)</p>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{kpiData.newCases}</h3>
            </div>
            <Activity className="text-purple-500 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Alertas Ativos</p>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">2</h3>
            </div>
            <AlertTriangle className="text-red-500 w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Casos por Município</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="Casos" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Evolução Temporal</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="Casos" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;