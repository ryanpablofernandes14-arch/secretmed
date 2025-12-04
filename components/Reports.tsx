import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { MedicalCase, DISEASE_OPTIONS, UserRole, CITY_COORDINATES } from '../types';
import { FileText, Download, Plus, Filter, FileSpreadsheet } from 'lucide-react';

interface ReportsProps {
  cases: MedicalCase[];
  role: UserRole;
  onAddCase: (newCase: MedicalCase) => void;
}

const Reports: React.FC<ReportsProps> = ({ cases, role, onAddCase }) => {
  const [filterDisease, setFilterDisease] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    doctor: '',
    disease: DISEASE_OPTIONS[0],
    city: Object.keys(CITY_COORDINATES)[0],
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // Filter Logic
  const filteredCases = cases.filter(c => 
    filterDisease ? c.disease === filterDisease : true
  );

  // CSV Export
  const downloadCSV = () => {
    const headers = ['ID,Médico,Doença,Município,Data,Observações'];
    const rows = filteredCases.map(c => 
      `${c.id},"${c.doctor}","${c.disease}","${c.city}",${c.date},"${c.notes || ''}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "relatorio_epidemiologico.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Relatório Epidemiológico Detalhado", 14, 15);
    
    const tableData = filteredCases.map(c => [
      c.doctor, c.disease, c.city, c.date, c.notes || '-'
    ]);

    autoTable(doc, {
      head: [['Médico', 'Doença', 'Município', 'Data', 'Obs']],
      body: tableData,
      startY: 20,
    });

    doc.save("relatorio_epidemiologico.pdf");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const coords = CITY_COORDINATES[formData.city] || { lat: 0, lng: 0 };
    
    const newCase: MedicalCase = {
      id: Date.now().toString(),
      ...formData,
      lat: coords.lat,
      lng: coords.lng
    };
    
    onAddCase(newCase);
    setIsModalOpen(false);
    // Reset form
    setFormData({
      doctor: '',
      disease: DISEASE_OPTIONS[0],
      city: Object.keys(CITY_COORDINATES)[0],
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const canAdd = role === UserRole.ADMIN || role === UserRole.DOCTOR;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <div className="flex items-center gap-2">
          <Filter className="text-gray-500" size={20} />
          <select 
            value={filterDisease} 
            onChange={(e) => setFilterDisease(e.target.value)}
            className="border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Todas as Doenças</option>
            {DISEASE_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="flex gap-2">
          <button onClick={downloadCSV} className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition text-sm">
            <FileSpreadsheet size={16} /> CSV
          </button>
          <button onClick={downloadPDF} className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition text-sm">
            <FileText size={16} /> PDF
          </button>
          {canAdd && (
            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition text-sm">
              <Plus size={16} /> Novo Caso
            </button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Médico</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Doença</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Município</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Data</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Obs</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredCases.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{c.doctor}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {c.disease}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{c.city}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{c.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{c.notes}</td>
              </tr>
            ))}
            {filteredCases.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">Nenhum caso encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Adicionar Novo Caso</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Médico Responsável</label>
                <input required name="doctor" value={formData.doctor} onChange={handleInputChange} type="text" className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Doença</label>
                <select name="disease" value={formData.disease} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border">
                  {DISEASE_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Município</label>
                <select name="city" value={formData.city} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border">
                  {Object.keys(CITY_COORDINATES).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Data</label>
                <input required name="date" type="date" value={formData.date} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Observações</label>
                <textarea name="notes" value={formData.notes} onChange={handleInputChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"></textarea>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">Salvar Caso</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;