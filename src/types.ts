export type TabType = 'home' | 'faq' | 'savings' | 'loan' | 'locations';

export interface FaqStep {
  step: number;
  text: string;
  image: string;
}

export interface FaqTopic {
  id: string;
  title: string;
  icon: string;
  description: string;
  videoUrl: string;
  steps: FaqStep[];
}

export interface SavingsResult {
  depositAmount: number;
  termMonths: number;
  interestRate: number;
  estimatedInterest: number;
  totalAmount: number;
}

export interface LoanScheduleItem {
  period: number;
  dueDate: string;
  remainingPrincipal: number;
  principalPayment: number;
  interestPayment: number;
  totalPayment: number;
}

export interface LoanResult {
  loanAmount: number;
  termMonths: number;
  interestRate: number;
  disbursementDate: string;
  repaymentDay: number;
  totalInterest: number;
  totalPayment: number;
  schedule: LoanScheduleItem[];
}

export interface BranchLocation {
  id: number;
  name: string;
  address: string;
  phone?: string;
  iframeSrc: string;
  hours: string;
}
