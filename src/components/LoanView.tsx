import React, { useState } from 'react';
import { calculateLoanSchedule, formatCurrency, formatNumberOnly } from '../utils';
import { Calculator, Calendar, RotateCcw, Table, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoanViewProps {
  onBackToHome: () => void;
}

export const LoanView: React.FC<LoanViewProps> = ({ onBackToHome }) => {
  // Form input states
  const [loanInput, setLoanInput] = useState<string>('666666667'); // Ví dụ trong PDF: 666,666,667 VND
  const [termMonthsInput, setTermMonthsInput] = useState<string>('240'); // 240 tháng = 20 năm
  const [rateInput, setRateInput] = useState<string>('8.0'); // 8%/năm
  const [disbursementDate, setDisbursementDate] = useState<string>('2026-06-16'); // YYYY-MM-DD
  const [repaymentDay, setRepaymentDay] = useState<number>(16); // Ngày 16 định kỳ
  const [roundingMode, setRoundingMode] = useState<'unit' | 'thousand'>('unit');

  // Step state: 1 = Form, 2 = Detail Table
  const [showDetail, setShowDetail] = useState<boolean>(false);

  const handleLoanInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoanInput(formatNumberOnly(e.target.value));
  };

  const handleTermInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTermMonthsInput(formatNumberOnly(e.target.value));
  };

  const handleRateInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRateInput(e.target.value);
  };

  const handleReset = () => {
    setLoanInput('666666667');
    setTermMonthsInput('240');
    setRateInput('8.0');
    setDisbursementDate('2026-06-16');
    setRepaymentDay(16);
    setRoundingMode('unit');
    setShowDetail(false);
  };

  const currentLoanNum = Number(loanInput) || 0;
  const currentTermNum = Number(termMonthsInput) || 0;
  const currentRateNum = Number(rateInput) || 0;

  const res = calculateLoanSchedule(
    currentLoanNum,
    currentTermNum,
    currentRateNum,
    disbursementDate,
    repaymentDay,
    roundingMode
  );

  const isValid = currentLoanNum > 0 && currentTermNum > 0 && currentRateNum >= 0;

  // Ví dụ giải ngân ngày 16/06/2026
  const formatDisbursementDisplay = (dateStr: string) => {
    try {
      const [y, m, d] = dateStr.split('-');
      if (y && m && d) return `${d}/${m}/${y}`;
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none text-white">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <span className="px-4 py-1.5 bg-white/15 border border-white/25 text-white font-semibold text-xs rounded-full uppercase tracking-widest mb-3 inline-block backdrop-blur-md shadow-lg">
          Tính Toán Nghiệp Vụ Tín Dụng
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          Bảng Tính Lịch Trả Nợ (Dư Nợ Giảm Dần)
        </h1>
        <p className="text-white/80 text-sm sm:text-base font-light">
          Tra cứu chi tiết tiền gốc trả đều và tiền lãi tính trên dư nợ giảm dần theo từng kỳ hạn hàng tháng
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!showDetail ? (
          /* ================= STEP 1: INPUT FORM ================= */
          <motion.div
            key="loan-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12"
          >
            {/* Form Column (7 Cols) */}
            <div className="lg:col-span-7 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[36px] p-6 sm:p-8 shadow-2xl text-white">
              <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <Calculator className="w-6 h-6 text-amber-300" />
                  <span>Bước 1: Nhập Thông Tin Khoản Vay</span>
                </h2>
                <button
                  onClick={handleReset}
                  className="text-xs text-white/70 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/15 transition-colors border border-white/15 backdrop-blur-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Mặc định</span>
                </button>
              </div>

              <div className="space-y-6">
                
                {/* 1. Loan Amount */}
                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Số tiền muốn vay (VND) <span className="text-xs font-normal text-amber-300">(*Thiết kế dạng nhập trực tiếp)</span>
                  </label>
                  <div className="relative rounded-2xl shadow-sm">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={currentLoanNum > 0 ? new Intl.NumberFormat('vi-VN').format(currentLoanNum) : ''}
                      onChange={handleLoanInput}
                      placeholder="Ví dụ: 666.666.667"
                      className="block w-full rounded-2xl border border-white/20 focus:border-amber-300 bg-black/30 py-4 pl-4 pr-16 font-mono text-xl font-bold text-white focus:outline-none transition-colors"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 font-bold text-white/60 text-sm">
                      VND
                    </div>
                  </div>
                </div>

                {/* 2. Term Months */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-white mb-2">
                      Thời gian vay (Tháng)
                    </label>
                    <div className="relative rounded-2xl shadow-sm">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={termMonthsInput}
                        onChange={handleTermInput}
                        className="block w-full rounded-2xl border border-white/20 focus:border-amber-300 bg-black/30 py-3 pl-4 pr-16 font-mono text-lg font-bold text-white focus:outline-none transition-colors"
                      />
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 font-bold text-white/60 text-xs">
                        Tháng ({currentTermNum > 0 ? Math.round((currentTermNum/12)*10)/10 : 0} năm)
                      </div>
                    </div>
                  </div>

                  {/* 3. Interest Rate */}
                  <div>
                    <label className="block text-sm font-bold text-white mb-2">
                      Lãi suất năm (%)
                    </label>
                    <div className="relative rounded-2xl shadow-sm">
                      <input
                        type="number"
                        step="0.1"
                        value={rateInput}
                        onChange={handleRateInput}
                        className="block w-full rounded-2xl border border-white/20 focus:border-amber-300 bg-black/30 py-3 pl-4 pr-16 font-mono text-lg font-bold text-white focus:outline-none transition-colors"
                      />
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 font-bold text-white/60 text-xs">
                        %/Năm
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Dates & Repayment Day */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-white mb-2">
                      Ngày giải ngân
                    </label>
                    <div className="relative rounded-2xl shadow-sm">
                      <input
                        type="date"
                        value={disbursementDate}
                        onChange={(e) => setDisbursementDate(e.target.value)}
                        className="block w-full rounded-2xl border border-white/20 focus:border-amber-300 bg-black/30 py-3 px-4 font-mono text-sm font-bold text-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-white mb-2">
                      Ngày trả nợ định kỳ hằng tháng
                    </label>
                    <select
                      value={repaymentDay}
                      onChange={(e) => setRepaymentDay(Number(e.target.value))}
                      className="block w-full rounded-2xl border border-white/20 focus:border-amber-300 bg-black/30 py-3.5 px-4 font-mono text-sm font-bold text-white focus:outline-none transition-colors [&>option]:bg-gray-900 [&>option]:text-white"
                    >
                      {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
                        <option key={day} value={day}>Ngày {day} hằng tháng</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 5. Rounding Rules */}
                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Quy tắc làm tròn số
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRoundingMode('unit')}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        roundingMode === 'unit'
                          ? 'bg-amber-500 border-amber-300 text-gray-950 shadow-lg'
                          : 'bg-white/5 border-white/15 text-white/80 hover:border-white/30'
                      }`}
                    >
                      Làm tròn đến đơn vị đồng
                    </button>

                    <button
                      type="button"
                      onClick={() => setRoundingMode('thousand')}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        roundingMode === 'thousand'
                          ? 'bg-amber-500 border-amber-300 text-gray-950 shadow-lg'
                          : 'bg-white/5 border-white/15 text-white/80 hover:border-white/30'
                      }`}
                    >
                      Làm tròn đến 1.000 đồng
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/60 italic font-light">* Sai lệch làm tròn sẽ được tự động điều chỉnh chính xác vào kỳ trả nợ cuối cùng.</p>
                </div>

              </div>
            </div>

            {/* Quick Estimate Column (5 Cols) */}
            <div className="lg:col-span-5 bg-white/15 backdrop-blur-2xl rounded-[36px] p-6 sm:p-8 text-white shadow-2xl flex flex-col justify-between border border-white/25">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300">Tóm tắt khoản vay</span>
                  <Table className="w-5 h-5 text-amber-300" />
                </div>

                {isValid ? (
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs text-white/70 mb-1 font-light">Số tiền trả hàng tháng (Dự tính kỳ đầu)</p>
                      <p className="font-mono text-2xl sm:text-4xl font-extrabold text-amber-300 tracking-tight">
                        {res.schedule.length > 0 ? formatCurrency(res.schedule[0].totalPayment) : '0 VND'}
                      </p>
                      <p className="text-[11px] text-white/70 mt-1 font-light">
                        Từ kỳ 2 số tiền trả sẽ giảm dần hàng tháng
                      </p>
                    </div>

                    <div className="bg-black/30 rounded-2xl p-4 backdrop-blur-md space-y-3 border border-white/15 text-xs sm:text-sm shadow-inner">
                      <div className="flex justify-between">
                        <span className="text-white/80 font-light">Tổng tiền vay gốc:</span>
                        <span className="font-mono font-bold text-white">{formatCurrency(res.loanAmount)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/80 font-light">Tổng tiền lãi phải trả:</span>
                        <span className="font-mono font-bold text-amber-300">+{formatCurrency(res.totalInterest)}</span>
                      </div>
                      <div className="pt-2 border-t border-white/15 flex justify-between font-bold text-sm sm:text-base">
                        <span className="text-white">Tổng phải trả:</span>
                        <span className="font-mono text-white">{formatCurrency(res.totalPayment)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-white/80">
                    <ShieldAlert className="w-12 h-12 mx-auto mb-3 text-amber-300" />
                    <p className="text-sm">Vui lòng nhập số tiền vay lớn hơn 0 để tính toán.</p>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <button
                  disabled={!isValid}
                  onClick={() => setShowDetail(true)}
                  className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-gray-950 py-4 px-6 rounded-2xl font-extrabold text-sm sm:text-base shadow-lg transition-all flex items-center justify-center space-x-2 active:scale-95 cursor-pointer border border-amber-300/30"
                >
                  <span>Bước 2: Xem Chi Tiết Bảng Lịch Trả Nợ</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================= STEP 2: DETAIL SCHEDULE TABLE ================= */
          <motion.div
            key="loan-detail"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white/10 backdrop-blur-2xl rounded-[36px] shadow-2xl border border-white/20 overflow-hidden mb-12 text-white"
          >
            {/* Header info bar */}
            <div className="bg-white/10 backdrop-blur-xl text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/20">
              <div>
                <button
                  onClick={() => setShowDetail(false)}
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider bg-white/15 hover:bg-white/25 border border-white/20 px-3.5 py-2 rounded-xl mb-4 transition-colors shadow-md cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Quay lại chỉnh sửa số tiền</span>
                </button>
                <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">Bảng Lịch Trả Nợ Khoản Vay Dư Nợ Giảm Dần</h2>
                <p className="text-xs sm:text-sm text-white/80 mt-1 font-light">
                  Phương thức: Trả gốc đều • Lãi tính trên dư nợ giảm dần • Giải ngân {formatDisbursementDisplay(disbursementDate)}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-xs sm:text-sm bg-black/30 p-4 rounded-2xl border border-white/15 shadow-inner">
                <div>
                  <span className="text-white/70 block text-[11px] font-light">Số tiền vay</span>
                  <span className="font-mono font-bold text-white text-base">{formatCurrency(res.loanAmount)}</span>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <span className="text-white/70 block text-[11px] font-light">Tổng lãi phải trả</span>
                  <span className="font-mono font-bold text-amber-300 text-base">{formatCurrency(res.totalInterest)}</span>
                </div>
              </div>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto max-h-[600px] overflow-y-auto no-scrollbar">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-black/40 text-amber-300 text-xs font-bold uppercase sticky top-0 z-10 shadow-sm backdrop-blur-md">
                  <tr>
                    <th className="py-4 px-4 sm:px-6 text-center w-16">STT</th>
                    <th className="py-4 px-4 sm:px-6">Kỳ Trả Nợ / Ngày</th>
                    <th className="py-4 px-4 sm:px-6 text-right">Số Gốc Còn Lại</th>
                    <th className="py-4 px-4 sm:px-6 text-right">Gốc Trả Đều</th>
                    <th className="py-4 px-4 sm:px-6 text-right">Lãi Kỳ Hiện Tại</th>
                    <th className="py-4 px-4 sm:px-6 text-right text-emerald-300">Tổng Gốc + Lãi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-xs sm:text-sm font-mono">
                  {/* Row 0: Initial disbursement */}
                  <tr className="bg-white/5 text-white/70 italic font-light">
                    <td className="py-3 px-4 sm:px-6 text-center font-sans font-bold">0</td>
                    <td className="py-3 px-4 sm:px-6 font-sans">{formatDisbursementDisplay(disbursementDate)} (Giải ngân)</td>
                    <td className="py-3 px-4 sm:px-6 text-right font-bold text-white">{new Intl.NumberFormat('vi-VN').format(res.loanAmount)}</td>
                    <td className="py-3 px-4 sm:px-6 text-right">-</td>
                    <td className="py-3 px-4 sm:px-6 text-right">-</td>
                    <td className="py-3 px-4 sm:px-6 text-right">-</td>
                  </tr>

                  {res.schedule.map((item) => (
                    <tr key={item.period} className="hover:bg-white/10 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 text-center font-sans font-bold text-white/90">{item.period}</td>
                      <td className="py-3.5 px-4 sm:px-6 font-sans font-medium text-white">{item.dueDate}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-right font-medium text-white/90">{new Intl.NumberFormat('vi-VN').format(item.remainingPrincipal)}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-right text-white">{new Intl.NumberFormat('vi-VN').format(item.principalPayment)}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-right text-amber-300 font-bold">{new Intl.NumberFormat('vi-VN').format(item.interestPayment)}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-right font-extrabold text-emerald-300">{new Intl.NumberFormat('vi-VN').format(item.totalPayment)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-black/60 text-white font-mono text-xs sm:text-sm sticky bottom-0 z-10 backdrop-blur-md border-t border-white/20">
                  <tr>
                    <td colSpan={3} className="py-4 px-6 font-sans font-bold text-right uppercase">Tổng cộng:</td>
                    <td className="py-4 px-4 sm:px-6 text-right font-bold text-white">{new Intl.NumberFormat('vi-VN').format(res.loanAmount)}</td>
                    <td className="py-4 px-4 sm:px-6 text-right font-bold text-amber-300">{new Intl.NumberFormat('vi-VN').format(res.totalInterest)}</td>
                    <td className="py-4 px-4 sm:px-6 text-right font-extrabold text-emerald-300">{new Intl.NumberFormat('vi-VN').format(res.totalPayment)} VND</td>
                  </tr>
                </tfoot>
              </table>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center">
        <button
          onClick={onBackToHome}
          className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-sm backdrop-blur-md shadow-lg transition-all active:scale-95"
        >
          Quay lại menu chính
        </button>
      </div>

    </div>
  );
};
