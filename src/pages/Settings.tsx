import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true,
    marketing: false,
  });

  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@entreprise.com',
    company: 'Entreprise ABC',
    phone: '+33 6 12 34 56 78',
  });

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement profile update
    alert('Profil mis à jour avec succès !');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Paramètres</h1>
        <p className="text-gray-600">Gérez vos préférences et informations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profil */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Profil</h2>
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom complet
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email professionnel
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Entreprise
              </label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="input"
              />
            </div>

            <button type="submit" className="btn-primary">
              Sauvegarder les modifications
            </button>
          </form>
        </div>

        {/* Notifications */}
        <div className="space-y-8">
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Notifications</h2>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {key === 'email' && 'Notifications par email'}
                      {key === 'push' && 'Notifications push'}
                      {key === 'weekly' && 'Résumé hebdomadaire'}
                      {key === 'marketing' && 'Communications marketing'}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {key === 'email' && 'Recevez des notifications par email'}
                      {key === 'push' && 'Recevez des notifications sur votre navigateur'}
                      {key === 'weekly' && 'Recevez un résumé hebdomadaire de vos activités'}
                      {key === 'marketing' && 'Recevez nos newsletters et offres'}
                    </p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange(key as keyof typeof notifications)}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      value ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ease-in-out ${
                        value ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Sécurité */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Sécurité</h2>
            <div className="space-y-4">
              <button className="btn-secondary w-full">
                Changer le mot de passe
              </button>
              <button className="btn-secondary w-full">
                Activer l'authentification à deux facteurs
              </button>
              <button className="btn-secondary w-full">
                Gérer les appareils connectés
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings; 