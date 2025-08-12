import React, { useEffect, useState } from 'react';

interface Account {
  account_info: {
    account_id: string;
    account_type: string;
    display_name: string;
    currency: string;
  };
  balance: {
    current: number;
    available: number;
  };
  transactions: Array<{
    transaction_id: string;
    description: string;
    amount: number;
    timestamp: string;
  }>;
}

const Dashboard: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);

  useEffect(() => {
    const bankingData = localStorage.getItem('bankingData');
    if (bankingData) {
      const data = JSON.parse(bankingData);
      setAccounts(data.accounts || []);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Tableau de bord</h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <div key={account.account_info.account_id} className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {account.account_info.display_name}
              </h2>
              
              <div className="mb-6">
                <p className="text-sm text-gray-500">Solde actuel</p>
                <p className="text-2xl font-bold text-gray-900">
                  {account.balance.current.toLocaleString('fr-FR', {
                    style: 'currency',
                    currency: account.account_info.currency
                  })}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-800">Dernières transactions</h3>
                {account.transactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.transaction_id} className="border-b pb-2">
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600">{transaction.description}</p>
                      <p className={`text-sm font-medium ${
                        transaction.amount < 0 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {transaction.amount.toLocaleString('fr-FR', {
                          style: 'currency',
                          currency: account.account_info.currency
                        })}
                      </p>
                    </div>
                    <p className="text-xs text-gray-400">
                      {new Date(transaction.timestamp).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
