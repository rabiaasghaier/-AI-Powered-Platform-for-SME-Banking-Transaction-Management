import React, { useState } from 'react';
import { PlusCircle, Download, Filter, Search } from 'lucide-react';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import Input from '../components/ui/Input';
import InvoiceStatus from '../components/invoices/InvoiceStatus';

// Définition de l'interface Invoice
interface Invoice {
  id: string;
  number: string;
  client: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
  dueDate: string;
}

const Invoices: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'paid' | 'overdue'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const mockInvoices: Invoice[] = [
    {
      id: '1',
      number: 'INV-2024-001',
      client: 'Tech Solutions SA',
      amount: 1500.00,
      date: '2024-03-01',
      status: 'paid',
      dueDate: '2024-03-15'
    },
    {
      id: '2',
      number: 'INV-2024-002',
      client: 'Digital Services SARL',
      amount: 2300.00,
      date: '2024-03-05',
      status: 'pending',
      dueDate: '2024-03-20'
    },
    {
      id: '3',
      number: 'INV-2024-003',
      client: 'Innovation Corp',
      amount: 3800.00,
      date: '2024-02-15',
      status: 'overdue',
      dueDate: '2024-03-01'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid':
        return 'Payée';
      case 'pending':
        return 'En attente';
      case 'overdue':
        return 'En retard';
      default:
        return status;
    }
  };

  const filteredInvoices = mockInvoices
    .filter(invoice => activeTab === 'all' || invoice.status === activeTab)
    .filter(invoice => 
      invoice.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const handleRowClick = (invoice: Invoice) => {
    // Here you would navigate to invoice detail page
    console.log('Viewing invoice:', invoice.id);
  };
  
  const columns = [
    {
      header: 'Numéro',
      accessor: 'number',
    },
    {
      header: 'Client',
      accessor: 'client',
    },
    {
      header: 'Montant',
      accessor: (invoice: Invoice) => 
        invoice.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }),
      className: 'text-right',
    },
    {
      header: 'Date',
      accessor: (invoice: Invoice) => new Date(invoice.date).toLocaleDateString('fr-FR'),
    },
    {
      header: 'Échéance',
      accessor: (invoice: Invoice) => new Date(invoice.dueDate).toLocaleDateString('fr-FR'),
    },
    {
      header: 'Statut',
      accessor: (invoice: Invoice) => <InvoiceStatus status={invoice.status} />,
      className: 'text-right',
    },
  ];
  
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Factures</h1>
        <p className="text-gray-600">Gérez vos factures et suivez leurs statuts</p>
      </div>

      {/* Actions et Recherche */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="flex-1 w-full sm:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher une facture..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute left-3 top-2.5">🔍</span>
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 w-full sm:w-auto">
          + Nouvelle Facture
        </button>
      </div>

      {/* Filtres */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-6">
            {[
              { key: 'all', label: 'Toutes' },
              { key: 'pending', label: 'En attente' },
              { key: 'paid', label: 'Payées' },
              { key: 'overdue', label: 'En retard' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`
                  py-4 px-1 border-b-2 font-medium text-sm
                  ${activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                `}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Liste des factures */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Numéro
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Échéance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {invoice.number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {invoice.client}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {invoice.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(invoice.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(invoice.dueDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(invoice.status)}`}>
                      {getStatusText(invoice.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-3">
                      <button className="text-blue-600 hover:text-blue-800">
                        Voir
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        Éditer
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Invoices;