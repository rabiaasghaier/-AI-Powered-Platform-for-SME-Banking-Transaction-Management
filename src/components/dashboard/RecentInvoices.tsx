import React from 'react';
import { FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Invoice {
  id: string;
  number: string;
  clientName: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
}

interface RecentInvoicesProps {
  invoices: Invoice[];
}

const StatusBadge: React.FC<{ status: Invoice['status'] }> = ({ status }) => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  
  const statusClasses = {
    paid: `${baseClasses} bg-green-100 text-green-800`,
    pending: `${baseClasses} bg-yellow-100 text-yellow-800`,
    overdue: `${baseClasses} bg-red-100 text-red-800`,
  };
  
  const statusLabels = {
    paid: 'Payée',
    pending: 'En attente',
    overdue: 'En retard',
  };
  
  return (
    <span className={statusClasses[status]}>
      {statusLabels[status]}
    </span>
  );
};

const RecentInvoices: React.FC<RecentInvoicesProps> = ({ invoices }) => {
  if (invoices.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Factures récentes</h3>
          <Link 
            to="/factures" 
            className="text-sm text-blue-600 hover:text-blue-700 transition-colors duration-200"
          >
            Voir tout
          </Link>
        </div>
        
        <div className="flex flex-col items-center justify-center py-8">
          <FileText size={48} className="text-gray-300 mb-4" />
          <p className="text-gray-500 text-sm">Aucune facture récente</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800">Factures récentes</h3>
        <Link 
          to="/factures" 
          className="text-sm text-blue-600 hover:text-blue-700 transition-colors duration-200"
        >
          Voir tout
        </Link>
      </div>
      
      <div className="divide-y divide-gray-100">
        {invoices.map((invoice) => (
          <Link 
            key={invoice.id}
            to={`/factures/${invoice.id}`}
            className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-blue-50 text-blue-600 mr-3">
                <FileText size={16} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">{invoice.number}</h4>
                <p className="text-xs text-gray-500">{invoice.clientName}</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="text-right mr-4">
                <p className="text-sm font-semibold text-gray-900">{invoice.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
                <p className="text-xs text-gray-500">{invoice.date}</p>
              </div>
              
              <StatusBadge status={invoice.status} />
              
              <ChevronRight size={16} className="text-gray-400 ml-2" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentInvoices;