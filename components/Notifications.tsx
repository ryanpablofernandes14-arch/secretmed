import React from 'react';
import { Notification, CITY_COORDINATES } from '../types';
import { Bell, AlertCircle, Clock } from 'lucide-react';

interface NotificationsProps {
  notifications: Notification[];
  onSimulate: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ notifications, onSimulate }) => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Central de Notificações</h2>
          <p className="text-gray-500 dark:text-gray-400">Alertas epidemiológicos em tempo real</p>
        </div>
        <button 
          onClick={onSimulate}
          className="flex items-center gap-2 px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg shadow transition font-medium"
        >
          <Bell size={20} /> Simular Alerta
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div key={notif.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border-l-4 border-yellow-500 flex gap-4 animate-fade-in">
            <div className="flex-shrink-0">
              <div className="bg-yellow-100 dark:bg-yellow-900 p-2 rounded-full">
                <AlertCircle className="text-yellow-600 dark:text-yellow-400" size={24} />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Alerta Epidemiológico</h4>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <Clock size={12} className="mr-1" />
                  {new Date(notif.timestamp).toLocaleString()}
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-1">{notif.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;