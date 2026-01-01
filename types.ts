
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export enum KYCStatus {
  NONE = 'NONE',
  BASIC = 'BASIC',
  UNDER_REVIEW = 'UNDER_REVIEW',
  FULL = 'FULL'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  kycStatus: KYCStatus;
  balance: number;
  country?: string;
}

export interface Transaction {
  id: string;
  recipient: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REJECTED' | 'APPROVED';
  date: string;
  type: 'SENT' | 'RECEIVED' | 'DEPOSIT';
}

export interface Corridor {
  from: string;
  to: string;
  rate: number;
  fee: number;
  status: 'ACTIVE' | 'PAUSED';
}
