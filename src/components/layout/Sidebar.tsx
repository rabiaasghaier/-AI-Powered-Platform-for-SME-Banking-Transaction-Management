import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  FileText, 
  Landmark, 
  PieChart, 
  Settings,
  CreditCard
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
}

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => 
      `flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
        isActive 
          ? 'bg-blue-50 text-blue-600' 
          : 'text-gray-600 hover:bg-gray-100'
      }`
    }
  >
    <span className="mr-3">{icon}</span>
    <span className="font-medium">{label}</span>
  </NavLink>
);

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside 
      className={`fixed top-0 left-0 h-full bg-white shadow-md transition-all duration-300 z-40 pt-16 ${
        isOpen ? 'w-64' : 'w-0 -translate-x-full lg:w-20 lg:translate-x-0'
      }`}
    >
      <div className="h-full overflow-y-auto py-4">
        <div className={`space-y-1 px-3 ${isOpen ? '' : 'lg:px-2'}`}>
          <NavItem 
            to="/" 
            icon={<LayoutDashboard size={20} />} 
            label={isOpen ? 'Tableau de bord' : ''}
          />
          <NavItem 
            to="/pme" 
            icon={<Building2 size={20} />} 
            label={isOpen ? 'PME' : ''}
          />
          <NavItem 
            to="/responsables" 
            icon={<Users size={20} />} 
            label={isOpen ? 'Responsables' : ''}
          />
          <NavItem 
            to="/clients" 
            icon={<Users size={20} />} 
            label={isOpen ? 'Clients' : ''}
          />
          <NavItem 
            to="/factures" 
            icon={<FileText size={20} />} 
            label={isOpen ? 'Factures' : ''}
          />
          <NavItem 
            to="/banking" 
            icon={<Landmark size={20} />} 
            label={isOpen ? 'Comptes Bancaires' : ''}
          />
          <NavItem 
            to="/transactions" 
            icon={<CreditCard size={20} />} 
            label={isOpen ? 'Transactions' : ''}
          />
          <NavItem 
            to="/analytics" 
            icon={<PieChart size={20} />} 
            label={isOpen ? 'Analytiques' : ''}
          />
          
          <div className="mt-6 border-t border-gray-200 pt-4">
            <NavItem 
              to="/settings" 
              icon={<Settings size={20} />} 
              label={isOpen ? 'Paramètres' : ''}
            />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;