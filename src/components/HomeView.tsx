import React from 'react';
import { TabType } from '../types';
import { HelpCircle, PiggyBank, Calculator, MapPin, ShieldCheck, ArrowRight, PhoneCall, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SUPPORT_ADVISOR } from '../data';

interface HomeViewProps {
  onSelectTab: (tab: TabType) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectTab }) => {
  const cards = [
    {
      id: 'faq' as TabType,
      title: 'Giải Đáp Thắc Mắc',
      subtitle: '4 thắc mắc thường gặp nhất',
      desc: 'Quên mật khẩu iPay, đóng thẻ, xác thực CCCD gắn chip, cập nhật sinh trắc học',
      icon: HelpCircle,
      color: 'from-blue-600 to-[#00549A]',
      accent: 'bg-blue-500',
      tag: 'Phổ biến nhất'
    },
    {
      id: 'savings' as TabType,
      title: 'Tính Lãi Tiết Kiệm',
      subtitle: 'Dự tính tiền lãi chính xác',
      desc: 'Tính toán nhanh số tiền lãi nhận được theo các kỳ hạn gửi với mức lãi suất ưu đãi',
      icon: PiggyBank,
      color: 'from-emerald-600 to-teal-700',
      accent: 'bg-emerald-500',
      tag: 'Sinh lời tối ưu'
    },
    {
      id: 'loan' as TabType,
      title: 'Lịch Trả Nợ Vay',
      subtitle: 'Dư nợ giảm dần tự động',
      desc: 'Tra cứu bảng tính tiền gốc và tiền lãi phải trả từng kỳ hàng tháng một cách minh bạch',
      icon: Calculator,
      color: 'from-amber-600 to-orange-700',
      accent: 'bg-amber-500',
      tag: 'Minh bạch tài chính'
    },
    {
      id: 'locations' as TabType,
      title: 'Địa Chỉ & Bản Đồ',
      subtitle: '7 Trụ sở & PGD Bắc Phú Thọ',
      desc: 'Tra cứu danh sách địa chỉ, giờ giao dịch chi tiết kèm bản đồ Google Maps chỉ đường trực quan',
      icon: MapPin,
      color: 'from-indigo-600 to-purple-800',
      accent: 'bg-indigo-500',
      tag: 'Mạng lưới rộng khắp'
    }
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none">
      
      {/* Hero Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-2xl rounded-[36px] p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden mb-10 border border-white/20"
      >
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-white/25 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Kiosk Giao Dịch Thông Minh</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
            Kính Chào Quý Khách Đến Với <br className="hidden sm:inline" />
            <span className="text-amber-300">VietinBank Chi Nhánh Bắc Phú Thọ</span>
          </h1>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-light">
            Hệ thống hỗ trợ tra cứu tự động tại quầy. Quý khách vui lòng chạm vào các tiện ích bên dưới để nhận thông tin giải đáp nhanh chóng và chuẩn xác nhất.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm bg-black/25 p-3.5 sm:p-4 rounded-2xl backdrop-blur-md border border-white/15 shadow-inner">
            <div className="flex items-center gap-2 font-medium text-white/90">
              <PhoneCall className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Hỗ trợ trực tiếp tại quầy:</span>
            </div>
            <span className="font-bold text-amber-300 text-sm sm:text-base">{SUPPORT_ADVISOR.name} ({SUPPORT_ADVISOR.phone})</span>
          </div>
        </div>
      </motion.div>

      {/* Section Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Danh Mục Dịch Vụ Quầy Giao Dịch</h2>
          <p className="text-sm text-white/70 font-light">Chạm vào màn hình để bắt đầu tra cứu thông tin</p>
        </div>
      </div>

      {/* 4 Large Interactive Kiosk Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectTab(card.id)}
              className="bg-white/10 backdrop-blur-xl hover:bg-white/15 rounded-[32px] p-6 sm:p-8 text-white shadow-xl hover:shadow-2xl cursor-pointer relative overflow-hidden group flex flex-col justify-between border border-white/20 transition-all duration-300"
            >
              <div className="absolute right-0 top-0 w-48 h-48 bg-white/10 rounded-full blur-2xl transform translate-x-12 -translate-y-12 group-hover:scale-150 transition-transform duration-500" />
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-inner group-hover:rotate-6 transition-transform">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full text-xs font-semibold text-amber-300 border border-white/15">
                    {card.tag}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold mb-2 tracking-tight flex items-center gap-2 text-white">
                  <span>{card.title}</span>
                </h3>
                <p className="text-amber-300 font-medium text-sm mb-4">{card.subtitle}</p>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-8 font-light">{card.desc}</p>
              </div>

              <div className="pt-4 border-t border-white/20 flex items-center justify-between">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider group-hover:underline text-white/90">Chạm để truy cập</span>
                <div className="w-10 h-10 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-md group-hover:bg-amber-400 group-hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Trust Indicators */}
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-wrap items-center justify-around gap-4 text-white/80 text-xs sm:text-sm font-light">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Bảo mật chuẩn Ngân hàng Nhà nước</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Hỗ trợ thao tác cảm ứng nhanh</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Thông tin công khai minh bạch</span>
        </div>
      </div>

    </div>
  );
};
