import React, { useState } from 'react';
import { SAVINGS_TERMS } from '../data';
import { calculateSavings, formatCurrency, formatNumberOnly } from '../utils';
import { PiggyBank, AlertCircle, Video, RotateCcw, CheckCircle2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface SavingsViewProps {
  onBackToHome: () => void;
}

export const SavingsView: React.FC<SavingsViewProps> = ({ onBackToHome }) => {
  const [depositInput, setDepositInput] = useState<string>('100000000'); // 100tr VND default
  const [selectedMonths, setSelectedMonths] = useState<number>(12); // 12 month default
  const [rateInput, setRateInput] = useState<string>('5.0'); // 5% default

  // Validation States
  const [errors, setErrors] = useState<{ deposit?: string; term?: string; rate?: string }>({});

  const minDeposit = 500000; // 500k VND tối thiểu

  const handleTermChange = (months: number) => {
    setSelectedMonths(months);
    const foundTerm = SAVINGS_TERMS.find(t => t.months === months);
    if (foundTerm) {
      setRateInput(foundTerm.defaultRate.toString());
    }
    setErrors(prev => ({ ...prev, term: undefined }));
  };

  const handleDepositChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = formatNumberOnly(e.target.value);
    setDepositInput(raw);
    const num = Number(raw);
    if (!raw || num <= 0 || num < minDeposit) {
      setErrors(prev => ({ ...prev, deposit: 'Vui lòng nhập số tiền gửi hợp lệ (Tối thiểu 500.000 VND).' }));
    } else {
      setErrors(prev => ({ ...prev, deposit: undefined }));
    }
  };

  const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setRateInput(val);
    const num = Number(val);
    if (val.trim() === '' || isNaN(num) || num < 0 || num > 20) {
      setErrors(prev => ({ ...prev, rate: 'Vui lòng nhập lãi suất hợp lệ (0% - 20%/năm).' }));
    } else {
      setErrors(prev => ({ ...prev, rate: undefined }));
    }
  };

  const handleReset = () => {
    setDepositInput('100000000');
    setSelectedMonths(12);
    setRateInput('5.0');
    setErrors({});
  };

  const currentDepositNum = Number(depositInput) || 0;
  const currentRateNum = Number(rateInput) || 0;
  const isValid = !errors.deposit && !errors.rate && currentDepositNum >= minDeposit;

  const res = calculateSavings(currentDepositNum, selectedMonths, currentRateNum);

  const tiktokUrl = "https://www.tiktok.com/@nguyentrangtkneu/video/7202579533806062875?is_from_webapp=1&sender_device=pc&web_id=7603681770291086866";

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none text-white">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="px-4 py-1.5 bg-white/15 border border-white/25 text-white font-semibold text-xs rounded-full uppercase tracking-widest mb-3 inline-block backdrop-blur-md shadow-lg">
          Công Cụ Tính Lãi Tiền Gửi
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          Tính Tiền Lãi Tiết Kiệm Dự Tính
        </h1>
        <p className="text-white/80 text-sm sm:text-base font-light">
          Nhập số tiền dự định gửi để VietinBank tính toán chính xác số tiền lãi Quý khách nhận được khi đến hạn
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        
        {/* Input Form Column (7 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[36px] p-6 sm:p-8 shadow-2xl text-white"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <PiggyBank className="w-6 h-6 text-amber-300" />
              <span>Thông Tin Tiền Gửi</span>
            </h2>
            <button
              onClick={handleReset}
              className="text-xs text-white/70 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/15 transition-colors border border-white/15 backdrop-blur-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Nhập lại</span>
            </button>
          </div>

          <div className="space-y-6">
            
            {/* Deposit Amount Field */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                1. Số tiền gửi dự tính <span className="text-amber-300">*</span>
              </label>
              <div className="relative rounded-2xl shadow-sm">
                <input
                  type="text"
                  inputMode="numeric"
                  value={currentDepositNum > 0 ? new Intl.NumberFormat('vi-VN').format(currentDepositNum) : ''}
                  onChange={handleDepositChange}
                  placeholder="Ví dụ: 100.000.000"
                  className={`block w-full rounded-2xl border py-4 pl-4 pr-16 font-mono text-xl font-bold text-white placeholder:text-white/30 bg-black/30 focus:outline-none transition-colors ${
                    errors.deposit ? 'border-red-400 bg-red-950/40' : 'border-white/20 focus:border-amber-300'
                  }`}
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 font-bold text-white/60 text-sm">
                  VND
                </div>
              </div>
              {errors.deposit ? (
                <p className="mt-2 text-xs text-red-300 font-medium flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errors.deposit}</span>
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-white/60 font-light">Mức tối thiểu: 500.000 VND. Chỉ nhập chữ số nguyên dương.</p>
              )}
            </div>

            {/* Terms Selection Grid */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                2. Chọn kỳ hạn gửi <span className="text-amber-300">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {SAVINGS_TERMS.map((term) => {
                  const isSelected = selectedMonths === term.months;
                  return (
                    <button
                      key={term.months}
                      type="button"
                      onClick={() => handleTermChange(term.months)}
                      className={`py-3 px-2 rounded-2xl text-xs sm:text-sm font-bold transition-all border text-center flex flex-col items-center justify-center cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500 border-amber-300 text-gray-950 shadow-lg scale-105'
                          : 'bg-white/5 border-white/15 text-white/80 hover:border-white/30 hover:bg-white/10'
                      }`}
                    >
                      <span>{term.label}</span>
                      <span className={`text-[10px] font-normal ${isSelected ? 'text-gray-900 font-medium' : 'text-white/60'}`}>
                        ({term.defaultRate}%/năm)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interest Rate Field */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                3. Lãi suất ưu đãi (%/năm) <span className="text-amber-300">*</span>
              </label>
              <div className="relative rounded-2xl shadow-sm max-w-xs">
                <input
                  type="number"
                  step="0.1"
                  value={rateInput}
                  onChange={handleRateChange}
                  className={`block w-full rounded-2xl border py-3 pl-4 pr-16 font-mono text-lg font-bold text-white bg-black/30 focus:outline-none transition-colors ${
                    errors.rate ? 'border-red-400 bg-red-950/40' : 'border-white/20 focus:border-amber-300'
                  }`}
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 font-bold text-white/60 text-sm">
                  %/năm
                </div>
              </div>
              {errors.rate && (
                <p className="mt-2 text-xs text-red-300 font-medium flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errors.rate}</span>
                </p>
              )}
            </div>

          </div>
        </motion.div>

        {/* Result Column (5 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-5 bg-white/15 backdrop-blur-2xl rounded-[36px] p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between border border-white/25"
        >
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300">Kết quả dự tính</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>

            {isValid ? (
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-white/70 mb-1 font-light">Số tiền gốc ban đầu</p>
                  <p className="font-mono text-xl sm:text-2xl font-bold">{formatCurrency(res.depositAmount)}</p>
                </div>

                <div className="bg-black/30 rounded-2xl p-4 backdrop-blur-md border border-white/15 shadow-inner">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-white/90 font-medium">Tiền lãi dự tính nhận được</span>
                    <TrendingUp className="w-4 h-4 text-amber-300" />
                  </div>
                  <p className="font-mono text-2xl sm:text-4xl font-extrabold text-amber-300 tracking-tight">
                    +{formatCurrency(res.estimatedInterest)}
                  </p>
                  <p className="text-[11px] text-white/70 mt-2 font-light">
                    Kỳ hạn {res.termMonths} tháng • Lãi suất {res.interestRate}%/năm
                  </p>
                </div>

                <div className="pt-2">
                  <p className="text-xs text-white/70 mb-1 font-light">Tổng tiền (Gốc + Lãi) nhận được khi đến hạn</p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white">
                    {formatCurrency(res.totalAmount)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-white/80">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 text-amber-300 opacity-80" />
                <p className="text-sm font-medium">Vui lòng kiểm tra lại thông tin nhập hợp lệ bên trái để xem kết quả.</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-white/15">
            <p className="text-[11px] text-white/70 italic leading-relaxed mb-4 font-light">
              * Lưu ý: Công thức tính tiền lãi tính theo công thức chuẩn: (Số tiền x Lãi suất x Kỳ hạn) / 12. Lãi suất thực tế tại quầy có thể thay đổi nhẹ theo từng thời điểm trong ngày.
            </p>

            <a
              href={tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#EE0033] hover:bg-[#cc002c] text-white py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm shadow-lg transition-all flex items-center justify-center space-x-2 active:scale-95 border border-red-300/30"
            >
              <Video className="w-4 h-4 animate-bounce" />
              <span>Xem Video TikTok Hướng Dẫn Gửi Tiết Kiệm</span>
            </a>
          </div>

        </motion.div>

      </div>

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
