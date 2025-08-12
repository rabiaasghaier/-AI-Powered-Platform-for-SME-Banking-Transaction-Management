import React from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

type InvoiceStatusType = 'pending' | 'paid' | 'overdue';

interface InvoiceStatusProps {
  status: InvoiceStatusType;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

const InvoiceStatus: React.FC<InvoiceStatusProps> = ({
  status,
  size = 'md',
  showIcon = true,
}) => {
  const config = {
    pending: {
      label: 'En attente',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
      icon: <Clock size={size === 'sm' ? 12 : size === 'md' ? 14 : 16} />,
    },
    paid: {
      label: 'Payée',
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      icon: <CheckCircle size={size === 'sm' ? 12 : size === 'md' ? 14 : 16} />,
    },
    overdue: {
      label: 'En retard',
      bgColor: 'bg-red-100',
      textColor: 'text-red-800',
      icon: <AlertCircle size={size === 'sm' ? 12 : size === 'md' ? 14 : 16} />,
    },
  };

  const { label, bgColor, textColor, icon } = config[status];

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-sm px-3 py-1',
  };

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${bgColor} ${textColor} ${sizeClasses[size]}`}>
      {showIcon && <span className="mr-1">{icon}</span>}
      {label}
    </span>
  );
};

export default InvoiceStatus;