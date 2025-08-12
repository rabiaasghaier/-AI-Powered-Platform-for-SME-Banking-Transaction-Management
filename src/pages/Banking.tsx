import React, { useState } from 'react';
import { CreditCard, PlusCircle, RefreshCw, ExternalLink } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { BankAccount, Transaction } from '../types';

const Banking: React.FC = () => {
  // Mock data for demonstration
  const [accounts] = useState<BankAccount[]>([
    {
      id: '1',
      pmeId: 'pme1',
      name: 'Compte Professionnel',
      accountNumber: 'XXXX XXXX XXXX 1234',
      balance: 24680,
      currency: 'EUR',
      lastUpdated: '2023-07-12',
    },
    {
      id: '2',
      pmeId: 'pme1',
      name: 'Compte Épargne',
      accountNumber: 'XXXX XXXX XXXX 5678',
      balance: 15500,
      currency: 'EUR',
      lastUpdated: '2023-07-12',
    },
  ]);
  
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      accountId: '1',
      date: '2023-07-10',
      description: 'Paiement Facture INV-2023-001 - Acme Inc.',
      amount: 4200,
      type: 'credit',
      matchedInvoiceId: '1',
    },
    {
      id: '2',
      accountId: '1',
      date: '2023-07-05',
      description: 'Paiement Fournisseur ABC',
      amount: 1250,
      type: 'debit',
    },
    {
      id: '3',
      accountId: '1',
      date: '2023-07-02',
      description: 'Abonnement Service XYZ',
      amount: 49.99,
      type: 'debit',
    },
    {
      id: '4',
      accountId: '1',
      date: '2023-06-28',
      description: 'Paiement Facture INV-2023-002 - XYZ Corporation',
      amount: 2160,
      type: 'credit',
      matchedInvoiceId: '2',
    },
  ]);
  
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
  };
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Comptes bancaires</h1>
          <p className="text-gray-500 mt-1">Gérez vos comptes et suivez vos transactions</p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline"
            leftIcon={<RefreshCw size={16} />}
          >
            Synchroniser
          </Button>
          
          <Button 
            variant="primary"
            leftIcon={<PlusCircle size={16} />}
          >
            Connecter un compte
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {accounts.map((account) => (
          <Card key={account.id}>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-full bg-blue-50 text-blue-600">
                <CreditCard size={20} />
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                rightIcon={<ExternalLink size={14} />}
              >
                Détails
              </Button>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-800">{account.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{account.accountNumber}</p>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500">Solde actuel</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrency(account.balance)}</p>
              </div>
              
              <div className="text-right">
                <p className="text-xs text-gray-500">Dernière mise à jour</p>
                <p className="text-sm text-gray-700">{new Date(account.lastUpdated).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </Card>
        ))}
        
        <Card className="flex flex-col items-center justify-center border-2 border-dashed">
          <div className="p-3 rounded-full bg-gray-100 text-gray-400 mb-4">
            <PlusCircle size={24} />
          </div>
          <p className="text-gray-500 mb-2">Connecter un nouveau compte</p>
          <p className="text-xs text-gray-400 mb-4 text-center">Intégration via API TrueLayer</p>
          <Button
            variant="outline"
            size="sm"
            rightIcon={<ExternalLink size={14} />}
          >
            Connecter
          </Button>
        </Card>
      </div>
      
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Transactions récentes</h2>
      
      <Card noPadding>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(transaction.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {transaction.description}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium text-right ${
                    transaction.type === 'credit' ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {transaction.type === 'credit' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {transaction.matchedInvoiceId ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Correspondance trouvée
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Aucune correspondance
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Banking;