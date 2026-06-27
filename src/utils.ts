import { LoanScheduleItem, LoanResult, SavingsResult } from './types';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + ' VND';
};

export const formatNumberOnly = (val: string): string => {
  return val.replace(/\D/g, '');
};

export const calculateSavings = (
  amount: number,
  termMonths: number,
  ratePerYear: number
): SavingsResult => {
  if (amount <= 0 || termMonths <= 0 || ratePerYear < 0) {
    return {
      depositAmount: amount,
      termMonths,
      interestRate: ratePerYear,
      estimatedInterest: 0,
      totalAmount: amount
    };
  }
  // Tiền lãi = Số tiền gửi * (Lãi suất/100) * (tháng / 12)
  const estimatedInterest = Math.round((amount * (ratePerYear / 100) * termMonths) / 12);
  return {
    depositAmount: amount,
    termMonths,
    interestRate: ratePerYear,
    estimatedInterest,
    totalAmount: amount + estimatedInterest
  };
};

export const calculateLoanSchedule = (
  loanAmount: number,
  termMonths: number,
  ratePerYear: number,
  disbursementDateStr: string,
  repaymentDay: number,
  roundingMode: 'unit' | 'thousand' = 'unit'
): LoanResult => {
  if (loanAmount <= 0 || termMonths <= 0) {
    return {
      loanAmount,
      termMonths,
      interestRate: ratePerYear,
      disbursementDate: disbursementDateStr,
      repaymentDay,
      totalInterest: 0,
      totalPayment: loanAmount,
      schedule: []
    };
  }

  const schedule: LoanScheduleItem[] = [];
  const monthlyRate = ratePerYear / 100 / 12;

  // Gốc trả đều
  let basePrincipal = loanAmount / termMonths;
  if (roundingMode === 'unit') {
    basePrincipal = Math.round(basePrincipal);
  } else {
    basePrincipal = Math.round(basePrincipal / 1000) * 1000;
  }

  let remainingPrincipal = loanAmount;
  let totalInterest = 0;

  // Xử lý ngày giải ngân để tính ngày trả nợ tiếp theo
  let baseDate: Date;
  try {
    baseDate = new Date(disbursementDateStr);
    if (isNaN(baseDate.getTime())) baseDate = new Date();
  } catch {
    baseDate = new Date();
  }

  for (let i = 1; i <= termMonths; i++) {
    // Tính lãi kỳ hiện tại trên dư nợ đầu kỳ
    let currentInterest = remainingPrincipal * monthlyRate;
    if (roundingMode === 'unit') {
      currentInterest = Math.round(currentInterest);
    } else {
      currentInterest = Math.round(currentInterest / 1000) * 1000;
    }

    // Xác định gốc trả kỳ này
    let currentPrincipal = basePrincipal;
    // Nếu là kỳ cuối cùng, điều chỉnh số dư còn lại
    if (i === termMonths) {
      currentPrincipal = remainingPrincipal;
    } else if (remainingPrincipal - currentPrincipal < 0) {
      currentPrincipal = remainingPrincipal;
    }

    const totalPayment = currentPrincipal + currentInterest;
    remainingPrincipal = Math.max(0, remainingPrincipal - currentPrincipal);
    totalInterest += currentInterest;

    // Tính dueDate
    // Ví dụ giải ngân tháng 1, kỳ 1 là tháng 2 ngày repaymentDay
    const targetMonth = baseDate.getMonth() + i;
    const dueDateObj = new Date(baseDate.getFullYear(), targetMonth, repaymentDay);
    
    // Format dd/mm/yyyy
    const dd = String(dueDateObj.getDate()).padStart(2, '0');
    const mm = String(dueDateObj.getMonth() + 1).padStart(2, '0');
    const yyyy = dueDateObj.getFullYear();
    const dueDateFormatted = `${dd}/${mm}/${yyyy}`;

    schedule.push({
      period: i,
      dueDate: dueDateFormatted,
      remainingPrincipal,
      principalPayment: currentPrincipal,
      interestPayment: currentInterest,
      totalPayment
    });
  }

  return {
    loanAmount,
    termMonths,
    interestRate: ratePerYear,
    disbursementDate: disbursementDateStr,
    repaymentDay,
    totalInterest,
    totalPayment: loanAmount + totalInterest,
    schedule
  };
};
