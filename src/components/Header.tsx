import React, { useState, useEffect } from 'react';
import { TabType } from '../types';
import { APP_LOGO } from '../data';
import { Home, HelpCircle, PiggyBank, Calculator, MapPin, Volume2, Clock } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onEndConversation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onEndConversation }) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [greetPlayed, setGreetPlayed] = useState<boolean>(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setCurrentDate(now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }));
    };
    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePlayGreeting = () => {
    setGreetPlayed(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("Kính chào Quý khách đến với phòng giao dịch Ngân hàng Công Thương Việt Nam VietinBank Chi nhánh Bắc Phú Thọ.");
      utterance.lang = 'vi-VN';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const navItems = [
    { id: 'home' as TabType, label: 'Trang Chủ', icon: Home },
    { id: 'faq' as TabType, label: 'Giải Đáp Thắc Mắc', icon: HelpCircle },
    { id: 'savings' as TabType, label: 'Tính Lãi Tiết Kiệm', icon: PiggyBank },
    { id: 'loan' as TabType, label: 'Lịch Trả Nợ Vay', icon: Calculator },
    { id: 'locations' as TabType, label: 'Chi Nhánh & PGD', icon: MapPin },
  ];

  return (
    <header className="bg-white/10 backdrop-blur-2xl text-white shadow-2xl sticky top-0 z-40 select-none border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Branch Title */}
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="bg-white/90 p-2 rounded-xl shadow-md flex items-center justify-center h-14 backdrop-blur-sm">
              <img src={APP_LOGO} alt="VietinBank Logo" className="h-10 w-auto object-contain" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                VietinBank <span className="text-white/40 font-light hidden sm:inline">|</span> <span className="text-amber-300 sm:text-white sm:font-semibold">e-Kiosk Bắc Phú Thọ</span>
              </h1>
              <p className="text-xs text-white/70 hidden md:block font-light">Nâng giá trị cuộc sống - Hỗ trợ khách hàng tại quầy</p>
            </div>
          </div>

          {/* Clock & Greeting Audio */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl flex items-center space-x-3 border border-white/20 shadow-inner">
              <Clock className="w-5 h-5 text-amber-300 animate-pulse" />
              <div className="text-right">
                <div className="text-sm font-mono font-bold text-white tracking-wider">{currentTime}</div>
                <div className="text-[11px] text-white/70 capitalize">{currentDate}</div>
              </div>
            </div>

            <button 
              onClick={handlePlayGreeting}
              className={`p-3 rounded-xl flex items-center space-x-2 transition-all ${
                greetPlayed ? 'bg-white/10 border border-white/15 text-white/70' : 'bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold shadow-lg shadow-amber-500/20 border border-amber-300/30 animate-bounce'
              }`}
              title="Phát lời chào tự động"
            >
              <Volume2 className="w-5 h-5" />
              <span className="text-xs font-semibold">Lời chào</span>
            </button>
          </div>

          {/* End Conversation Button on Header */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onEndConversation}
              className="bg-[#EE0033]/80 hover:bg-[#EE0033] text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition-all flex items-center space-x-1.5 active:scale-95 border border-white/20 backdrop-blur-md"
            >
              <span>Kết Thúc</span>
            </button>
          </div>

        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-black/20 backdrop-blur-lg border-t border-white/10">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2.5 no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 sm:px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-200 border ${
                    isActive
                      ? 'bg-white/25 backdrop-blur-xl text-white shadow-lg border-white/40 font-bold scale-105'
                      : 'text-white/70 hover:bg-white/10 hover:text-white border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-amber-300' : 'text-white/70'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
