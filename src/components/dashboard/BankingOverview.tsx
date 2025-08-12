import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface Account {
  account_id: string;
  display_name: string;
  account_type: string;
  currency: string;
  current_balance?: number;
}

interface Transaction {
  transaction_id: string;
  timestamp: string;
  description: string;
  amount: number;
  currency: string;
}

const BankingOverview: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBankingData = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/banking-data');
        const data = response.data;
        
        if (data.accounts) setAccounts(data.accounts);
        if (data.transactions) setTransactions(data.transactions);
        
        setLoading(false);
      } catch (err) {
        setError('Erreur lors de la récupération des données bancaires');
        setLoading(false);
      }
    };

    // Récupérer les données du localStorage si disponibles
    const storedData = localStorage.getItem('bankingData');
    if (storedData) {
      const data = JSON.parse(storedData);
      if (data.accounts) setAccounts(data.accounts);
      if (data.transactions) setTransactions(data.transactions);
      setLoading(false);
    } else {
      fetchBankingData();
    }
  }, []);

  const prepareChartData = () => {
    const monthlyData = transactions.reduce((acc: any, transaction) => {
      const date = new Date(transaction.timestamp);
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
      
      if (!acc[monthYear]) {
        acc[monthYear] = {
          name: monthYear,
          dépenses: 0,
          revenus: 0
        };
      }

      if (transaction.amount < 0) {
        acc[monthYear].dépenses += Math.abs(transaction.amount);
      } else {
        acc[monthYear].revenus += transaction.amount;
      }

      return acc;
    }, {});

    return Object.values(monthlyData);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center p-4">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Résumé des comptes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map(account => (
          <div
            key={account.account_id}
            className="bg-white p-6 rounded-lg shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              {account.display_name}
            </h3>
            <p className="text-sm text-gray-500">{account.account_type}</p>
            <p className="mt-2 text-2xl font-bold text-blue-600">
              {account.current_balance?.toLocaleString()} {account.currency}
            </p>
          </div>
        ))}
      </div>

      {/* Graphique des transactions */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Aperçu des transactions
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={prepareChartData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenus" fill="#4CAF50" />
              <Bar dataKey="dépenses" fill="#f44336" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Liste des dernières transactions */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Dernières transactions
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {transactions.slice(0, 5).map(transaction => (
            <div
              key={transaction.transaction_id}
              className="px-6 py-4 flex justify-between items-center"
            >
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {transaction.description}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(transaction.timestamp).toLocaleDateString()}
                </p>
              </div>
              <p
                className={`text-sm font-semibold ${
                  transaction.amount >= 0
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {transaction.amount.toLocaleString()} {transaction.currency}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BankingOverview; 