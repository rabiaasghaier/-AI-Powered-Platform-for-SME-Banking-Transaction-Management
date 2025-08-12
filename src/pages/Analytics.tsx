import React, { useState } from 'react';

interface AnalyticsData {
  revenue: number;
  expenses: number;
  profit: number;
  transactions: number;
  clients: number;
  invoices: number;
}

const Analytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState('month');

  const mockData: AnalyticsData = {
    revenue: 45000,
    expenses: 28000,
    profit: 17000,
    transactions: 124,
    clients: 45,
    invoices: 78
  };

  const mockMonthlyData = [
    { month: 'Jan', revenue: 38000, expenses: 25000 },
    { month: 'Fév', revenue: 42000, expenses: 28000 },
    { month: 'Mar', revenue: 45000, expenses: 28000 },
    { month: 'Avr', revenue: 48000, expenses: 30000 },
    { month: 'Mai', revenue: 52000, expenses: 32000 },
    { month: 'Jun', revenue: 55000, expenses: 35000 },
  ];

  const categories = [
    { name: 'Services', percentage: 45 },
    { name: 'Produits', percentage: 30 },
    { name: 'Consulting', percentage: 15 },
    { name: 'Autres', percentage: 10 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytiques</h1>
        <p className="text-gray-600">Aperçu détaillé de vos performances</p>
      </div>

      {/* Sélecteur de période */}
      <div className="mb-8">
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="week">Cette semaine</option>
          <option value="month">Ce mois</option>
          <option value="quarter">Ce trimestre</option>
          <option value="year">Cette année</option>
        </select>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-medium mb-2">Chiffre d'affaires</h3>
          <p className="text-3xl font-bold">
            {mockData.revenue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </p>
          <p className="text-sm opacity-80 mt-2">+12% par rapport au mois dernier</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-medium mb-2">Bénéfices</h3>
          <p className="text-3xl font-bold">
            {mockData.profit.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </p>
          <p className="text-sm opacity-80 mt-2">+8% par rapport au mois dernier</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-medium mb-2">Transactions</h3>
          <p className="text-3xl font-bold">{mockData.transactions}</p>
          <p className="text-sm opacity-80 mt-2">+15% par rapport au mois dernier</p>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Revenus vs Dépenses</h3>
          <div className="h-64 flex items-end space-x-2">
            {mockMonthlyData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full space-y-1">
                  <div 
                    className="w-full bg-blue-500 rounded-t"
                    style={{ height: `${(data.revenue / 60000) * 200}px` }}
                  />
                  <div 
                    className="w-full bg-red-500 rounded-t"
                    style={{ height: `${(data.expenses / 60000) * 200}px` }}
                  />
                </div>
                <span className="text-xs text-gray-600 mt-2">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
              <span className="text-sm text-gray-600">Revenus</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2" />
              <span className="text-sm text-gray-600">Dépenses</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Répartition des revenus</h3>
          <div className="space-y-4">
            {categories.map((category, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{category.name}</span>
                  <span>{category.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Métriques supplémentaires */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Clients actifs</h3>
          <p className="text-2xl font-bold text-gray-900">{mockData.clients}</p>
          <div className="flex items-center mt-2">
            <span className="text-green-500 text-sm">+5%</span>
            <span className="text-gray-500 text-sm ml-2">vs mois dernier</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Factures émises</h3>
          <p className="text-2xl font-bold text-gray-900">{mockData.invoices}</p>
          <div className="flex items-center mt-2">
            <span className="text-green-500 text-sm">+12%</span>
            <span className="text-gray-500 text-sm ml-2">vs mois dernier</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Taux de conversion</h3>
          <p className="text-2xl font-bold text-gray-900">68%</p>
          <div className="flex items-center mt-2">
            <span className="text-green-500 text-sm">+3%</span>
            <span className="text-gray-500 text-sm ml-2">vs mois dernier</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Temps de paiement moyen</h3>
          <p className="text-2xl font-bold text-gray-900">15j</p>
          <div className="flex items-center mt-2">
            <span className="text-red-500 text-sm">+2j</span>
            <span className="text-gray-500 text-sm ml-2">vs mois dernier</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics; 