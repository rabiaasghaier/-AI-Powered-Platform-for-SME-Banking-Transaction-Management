// PME (SME) Types
export interface PME {
  id: string;
  name: string;
  sector: string;
  size: string;
  address: string;
  email: string;
  phone: string;
  createdAt: string;
}

// Responsable (Manager) Types
export interface Responsable {
  id: string;
  pmeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}

// Client Types
export interface Client {
  id: string;
  pmeId: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}

// Invoice Types
export type InvoiceStatus = 'pending' | 'paid' | 'overdue';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Invoice {
  id: string;
  pmeId: string;
  clientId: string;
  number: string;
  date: string;
  dueDate: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes?: string;
  clientName: string;
}

// Banking Types
export interface BankAccount {
  id: string;
  pmeId: string;
  name: string;
  accountNumber: string;
  balance: number;
  currency: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category?: string;
  matchedInvoiceId?: string;
}

// Dashboard Types
export interface DashboardStats {
  totalInvoices: number;
  paidInvoices: number;
  pendingInvoices: number;
  overdueInvoices: number;
  totalRevenue: number;
  revenueChange: {
    value: number;
    isPositive: boolean;
  };
  averagePaymentTime: number;
  accountBalance: number;
}