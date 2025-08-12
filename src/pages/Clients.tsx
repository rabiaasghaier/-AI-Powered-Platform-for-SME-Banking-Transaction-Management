import React, { useState } from 'react';
import { PlusCircle, Search, Filter, User } from 'lucide-react';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { Client } from '../types';

const Clients: React.FC = () => {
  // Mock data for demonstration
  const [clients] = useState<Client[]>([
    {
      id: '1',
      pmeId: 'pme1',
      name: 'Acme Inc.',
      contactName: 'John Doe',
      email: 'john.doe@acme.com',
      phone: '+33 1 23 45 67 89',
      address: '123 Business Ave, Paris, 75001',
      createdAt: '2023-01-15',
    },
    {
      id: '2',
      pmeId: 'pme1',
      name: 'XYZ Corporation',
      contactName: 'Jane Smith',
      email: 'jane.smith@xyz.com',
      phone: '+33 9 87 65 43 21',
      address: '456 Corporate Blvd, Lyon, 69001',
      createdAt: '2023-02-20',
    },
    {
      id: '3',
      pmeId: 'pme1',
      name: 'Smith Enterprises',
      contactName: 'Robert Johnson',
      email: 'robert@smith-enterprises.com',
      phone: '+33 6 12 34 56 78',
      address: '789 Enterprise St, Marseille, 13001',
      createdAt: '2023-03-10',
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredClients = clients.filter((client) => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleRowClick = (client: Client) => {
    // Here you would navigate to client detail page
    console.log('Viewing client:', client.id);
  };
  
  const columns = [
    {
      header: 'Entreprise',
      accessor: (client: Client) => (
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center mr-3">
            <User size={16} />
          </div>
          <div>
            <div className="font-medium text-gray-900">{client.name}</div>
            <div className="text-xs text-gray-500">{client.contactName}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Contact',
      accessor: (client: Client) => (
        <div>
          <div>{client.email}</div>
          <div className="text-xs text-gray-500">{client.phone}</div>
        </div>
      ),
    },
    {
      header: 'Adresse',
      accessor: 'address',
    },
    {
      header: 'Date de création',
      accessor: (client: Client) => new Date(client.createdAt).toLocaleDateString('fr-FR'),
    },
  ];
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-500 mt-1">Gérez vos clients et leurs informations</p>
        </div>
        
        <Button 
          variant="primary"
          leftIcon={<PlusCircle size={16} />}
        >
          Nouveau client
        </Button>
      </div>
      
      <Card className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="w-full md:w-64">
            <Input
              placeholder="Rechercher..."
              leftIcon={<Search size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              fullWidth
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              leftIcon={<Filter size={16} />}
              size="sm"
            >
              Filtrer
            </Button>
          </div>
        </div>
      </Card>
      
      <Table
        columns={columns}
        data={filteredClients}
        keyExtractor={(client) => client.id}
        onRowClick={handleRowClick}
        emptyState={
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">Aucun client trouvé</p>
            <Button 
              variant="primary"
              leftIcon={<PlusCircle size={16} />}
              size="sm"
            >
              Ajouter un client
            </Button>
          </div>
        }
      />
    </div>
  );
};

export default Clients;