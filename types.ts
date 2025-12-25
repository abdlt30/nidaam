
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  CASHIER = 'CASHIER'
}

export interface Product {
  id: string;
  name: string;
  barcode: string;
  price: number;
  cost: number;
  stock: number;
  category: string;
  image?: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  timestamp: number;
  employeeId: string;
  paymentMethod: 'CASH' | 'CARD';
}

export interface Purchase {
  id: string;
  supplierId: string;
  items: SaleItem[];
  total: number;
  date: string;
  status: 'RECEIVED' | 'PENDING';
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface Employee {
  id: string;
  name: string;
  role: UserRole;
  salary: number;
  attendanceStatus: 'PRESENT' | 'ABSENT' | 'OFF';
}
