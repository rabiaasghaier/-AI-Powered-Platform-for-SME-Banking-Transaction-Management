import React from 'react';
import { CreditCard, ExternalLink } from 'lucide-react';

interface BankAccount {
  id: string;
  name: string;
  balance: number;
  currency: string;
  lastUpdated: string;
}

interface BankBalanceProps {
  accounts: BankAccount[];
}

const BankBalance: React.FC<BankBalanceProps> = ({ accounts }) => {
  if (accounts.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Comptes bancaires</h3>
        
        <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
          <CreditCard size={48} className="text-gray-300 mb-4" />
          <p className="text-gray-500 text-center mb-4">Aucun compte bancaire connecté</p>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200 flex items-center">
            Connecter un compte
            <ExternalLink size={14} className="ml-1" />
          </button>
        </div>
      </div>
    );
  }
  
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800">Comptes bancaires</h3>
        <p className="text-sm text-gray-500 mt-1">Balance totale: {totalBalance.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
      </div>
      
      <div className="divide-y divide-gray-100">
        {accounts.map((account) => (
          <div key={account.id} className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-blue-50 text-blue-600 mr-3">
                <CreditCard size={16} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">{account.name}</h4>
                <p className="text-xs text-gray-500">Mis à jour: {account.lastUpdated}</p>
              </div>
            </div>
            
            <p className="text-sm font-semibold text-gray-900">
              {account.balance.toLocaleString('fr-FR', { style: 'currency', currency: account.currency })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BankBalance;