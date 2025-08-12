import React from 'react';

const ConnectBank: React.FC = () => {
  const handleConnectBank = () => {
    // URL de connexion TrueLayer avec vos paramètres
    const trueLayerAuthUrl = 'https://auth.truelayer-sandbox.com/?' + new URLSearchParams({
      response_type: 'code',
      client_id: 'sandbox-projetpme-4314f3',
      scope: 'info accounts balance cards transactions direct_debits standing_orders offline_access',
      redirect_uri: 'http://localhost:8000/callback',
      providers: 'uk-cs-mock uk-ob-all uk-oauth-all'
    }).toString();

    // Rediriger vers TrueLayer
    window.location.href = trueLayerAuthUrl;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Connectez votre compte bancaire
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Connectez-vous à votre banque via TrueLayer pour importer vos données
          </p>
        </div>

        <div className="mt-8">
          <button
            onClick={handleConnectBank}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Connecter ma banque
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConnectBank; 