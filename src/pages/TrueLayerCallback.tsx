import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TrueLayerCallback: React.FC = () => {
  const [authCode, setAuthCode] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Récupérer le code de l'URL s'il existe
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    if (code) {
      setAuthCode(code);
    }
  }, []);

  const handleSubmit = async () => {
    if (!authCode.trim()) {
      setStatus('Veuillez entrer le code d\'autorisation');
      return;
    }

    setStatus('Importation des données en cours...');
    try {
      const response = await fetch('http://localhost:8000/api/process-auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: authCode.trim() })
      });

      const data = await response.json();

      if (data.success) {
        setStatus('Données importées avec succès !');
        localStorage.setItem('bankingData', JSON.stringify(data.bankingData));
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setStatus('Erreur : ' + (data.error || 'Une erreur est survenue'));
      }
    } catch (error) {
      setStatus('Erreur lors de la connexion au serveur');
      console.error('Erreur:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Importation des données
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Collez le code d'autorisation pour importer vos données bancaires
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <label htmlFor="authCode" className="sr-only">
              Code d'autorisation
            </label>
            <input
              id="authCode"
              type="text"
              value={authCode}
              onChange={(e) => setAuthCode(e.target.value)}
              placeholder="Collez le code ici"
              className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            />
          </div>

          <div>
            <button
              onClick={handleSubmit}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Importer les données
            </button>
          </div>

          {status && (
            <div className="text-center">
              <p className={`text-sm ${
                status.includes('succès') ? 'text-green-600' : 
                status.includes('Erreur') ? 'text-red-600' : 
                'text-blue-600'
              }`}>
                {status}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrueLayerCallback; 