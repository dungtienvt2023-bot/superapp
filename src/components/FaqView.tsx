import React, { useState } from 'react';
import { FAQ_TOPICS, SUPPORT_ADVISOR } from '../data';
import { FaqTopic } from '../types';
import { KeyRound, CreditCard, ShieldCheck, ScanFace, Youtube, ArrowLeft, CheckCircle, HelpCircle, PhoneCall, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqViewProps {
  onBackToHome: () => void;
  onEndConversation: () => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ onBackToHome, onEndConversation }) => {
  const [selectedTopic, setSelectedTopic] = useState<FaqTopic | null>(null);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'ok' | 'not_ok'>('idle');

  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case 'KeyRound': return KeyRound;
      case 'CreditCard': return CreditCard;
      case 'ShieldCheck': return ShieldCheck;
      case 'ScanFace': return ScanFace;
      default: return HelpCircle;
    }
  };

  const handleSelectTopic = (topic: FaqTopic) => {
    setSelectedTopic(topic);
    setFeedbackState('idle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFeedbackOk = () => {
    setFeedbackState('ok');
    setTimeout(() => {
      setSelectedTopic(null);
      setFeedbackState('idle');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleFeedbackNotOk = () => {
    setFeedbackState('not_ok');
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none min-h-[800px] text-white">
      
      <AnimatePresence mode="wait">
        {!selectedTopic ? (
          /* ================= STEP 1: SELECT TOPIC CARD ================= */
          <motion.div
            key="topic-list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="px-4 py-1.5 bg-white/15 border border-white/25 text-white font-semibold text-xs rounded-full uppercase tracking-widest mb-3 inline-block backdrop-blur-md shadow-sm">
                Trung Tâm Tra Cứu Thao Tác
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
                Anh/chị đang gặp khó khăn với nội dung nào?
              </h1>
              <p className="text-white/80 text-sm sm:text-base font-light">
                Vui lòng chọn 1 trong 4 vấn đề thường gặp dưới đây để xem hướng dẫn chi tiết từng bước bằng hình ảnh và video
              </p>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {FAQ_TOPICS.map((topic) => {
                const Icon = getTopicIcon(topic.icon);
                return (
                  <motion.div
                    key={topic.id}
                    whileHover={{ y: -6, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelectTopic(topic)}
                    className="bg-white/10 backdrop-blur-xl hover:bg-white/20 rounded-[32px] p-6 shadow-xl cursor-pointer border border-white/20 hover:border-white/40 transition-all flex flex-col justify-between group h-80 text-white"
                  >
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-white/15 text-amber-300 group-hover:bg-amber-400 group-hover:text-gray-950 transition-colors flex items-center justify-center mb-6 shadow-md border border-white/15">
                        <Icon className="w-7 h-7" />
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors leading-snug">
                        {topic.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed line-clamp-3 font-light">
                        {topic.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/15 flex items-center justify-between text-amber-300 font-semibold text-xs uppercase tracking-wider">
                      <span>Xem hướng dẫn</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Menu Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-6 border-t border-white/15">
              <button
                onClick={onBackToHome}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/25 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all flex items-center space-x-2 active:scale-95 shadow-lg backdrop-blur-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại menu chính</span>
              </button>

              <button
                onClick={onEndConversation}
                className="bg-[#EE0033] hover:bg-[#d6002e] text-white border border-red-400/30 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all flex items-center space-x-2 active:scale-95 shadow-lg backdrop-blur-md"
              >
                <span>Kết thúc cuộc trò chuyện</span>
              </button>
            </div>

          </motion.div>
        ) : (
          /* ================= STEP 2: TOPIC DETAIL VIEW ================= */
          <motion.div
            key="topic-detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Navigation back */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/15">
              <button
                onClick={() => setSelectedTopic(null)}
                className="inline-flex items-center space-x-2 text-white hover:text-amber-300 font-semibold text-sm bg-white/15 border border-white/20 backdrop-blur-md px-4 py-2.5 rounded-xl hover:bg-white/25 transition-colors shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Chọn thắc mắc khác</span>
              </button>

              <div className="flex items-center space-x-3">
                <a
                  href={selectedTopic.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#EE0033] hover:bg-[#cc002c] text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-lg flex items-center space-x-2 animate-pulse border border-red-300/30"
                >
                  <Youtube className="w-5 h-5" />
                  <span>Xem Video YouTube</span>
                </a>
              </div>
            </div>

            {/* Header Topic Title */}
            <div className="bg-white/10 backdrop-blur-2xl border border-white/25 rounded-[36px] p-6 sm:p-8 text-white mb-10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-semibold text-amber-300 uppercase tracking-widest block mb-1">Quy trình hướng dẫn</span>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 text-white">{selectedTopic.title}</h1>
                <p className="text-white/80 text-sm max-w-2xl font-light">{selectedTopic.description}</p>
              </div>

              <div className="flex-shrink-0">
                <a
                  href={selectedTopic.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 text-[#EE0033] hover:bg-white px-5 py-3 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center space-x-2 group hover:scale-105 transition-all"
                >
                  <Youtube className="w-6 h-6 fill-[#EE0033] text-[#EE0033] group-hover:scale-110 transition-transform" />
                  <span>Mở Video Hướng Dẫn</span>
                </a>
              </div>
            </div>

            {/* Steps List */}
            <div className="space-y-8 mb-12">
              {selectedTopic.steps.map((stepItem) => (
                <div 
                  key={stepItem.step}
                  className="bg-white/10 backdrop-blur-xl rounded-[32px] p-6 sm:p-8 shadow-xl border border-white/20 flex flex-col lg:flex-row gap-6 items-start hover:border-white/40 transition-colors text-white"
                >
                  {/* Step Number & Text */}
                  <div className="lg:w-1/3 w-full">
                    <div className="inline-flex items-center space-x-2 bg-[#00529B] text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider mb-4 shadow-md border border-blue-400/30">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Bước {stepItem.step}</span>
                    </div>
                    <p className="text-white font-medium text-base sm:text-lg leading-relaxed font-light">
                      {stepItem.text}
                    </p>
                  </div>

                  {/* Step Image Illustration */}
                  <div className="lg:w-2/3 w-full bg-black/30 rounded-2xl p-2 sm:p-4 border border-white/15 flex items-center justify-center overflow-hidden">
                    <img 
                      src={stepItem.image} 
                      alt={`Bước ${stepItem.step}`} 
                      className="max-h-96 w-auto rounded-xl object-contain shadow-md transition-transform duration-300 hover:scale-[1.02]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://placehold.co/600x400/00549A/FFFFFF?text=Minh+Hoa+VietinBank";
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* YouTube Video Link Banner at end of topic */}
            <div className="bg-red-950/40 backdrop-blur-xl rounded-[32px] p-6 sm:p-8 border border-red-500/30 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl text-white">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EE0033] text-white flex items-center justify-center flex-shrink-0 shadow-lg border border-red-300/30">
                  <Youtube className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Xem video thao tác trực quan trên YouTube</h3>
                  <p className="text-xs sm:text-sm text-white/70 font-light">Video hướng dẫn chi tiết từ ngân hàng VietinBank giúp Quý khách thực hiện dễ dàng hơn</p>
                </div>
              </div>
              <a
                href={selectedTopic.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#EE0033] hover:bg-[#cc002c] text-white border border-red-300/30 px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md whitespace-nowrap active:scale-95 transition-all flex items-center space-x-2"
              >
                <span>Xem Ngay Trên YouTube</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* ================= INTERACTION QUESTION QUESTION CARD ================= */}
            <div className="bg-white/15 backdrop-blur-2xl rounded-[36px] p-8 border border-white/25 shadow-2xl max-w-4xl mx-auto mb-12 text-white">
              
              {feedbackState === 'idle' && (
                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight">
                    Sau khi xem hướng dẫn, Quý khách thực hiện ổn hay chưa?
                  </h3>
                  <p className="text-white/70 text-sm mb-8 font-light">
                    Khách hàng tại quầy vui lòng phản hồi để VietinBank hỗ trợ kịp thời
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={handleFeedbackOk}
                      className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all flex items-center justify-center space-x-2 border border-emerald-400/30"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Đã Thực Hiện Ổn</span>
                    </button>

                    <button
                      onClick={handleFeedbackNotOk}
                      className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-950 px-8 py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-amber-500/25 active:scale-95 transition-all flex items-center justify-center space-x-2 border border-amber-300/30"
                    >
                      <HelpCircle className="w-5 h-5" />
                      <span>Chưa Ổn (Cần Tư Vấn Thêm)</span>
                    </button>
                  </div>
                </div>
              )}

              {feedbackState === 'ok' && (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-6">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-emerald-300 mb-2">Tuyệt Vời! Cảm Ơn Quý Khách</h4>
                  <p className="text-white/80 text-sm font-light">Đang tự động quay lại menu chính cho Quý khách lựa chọn tiếp...</p>
                </motion.div>
              )}

              {feedbackState === 'not_ok' && (
                <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-black/30 border border-amber-400/40 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-left text-white">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="p-3 bg-amber-500 text-gray-950 rounded-2xl shadow-lg border border-amber-300/30">
                      <PhoneCall className="w-8 h-8 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-white mb-2">Thông Điệp Từ Chuyên Viên Tư Vấn</h4>
                      <p className="text-white/90 text-sm sm:text-base leading-relaxed italic font-light bg-white/10 p-4 rounded-xl border border-white/15 shadow-inner">
                        "{SUPPORT_ADVISOR.message}"
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15">
                    <div className="text-xs sm:text-sm text-white/80">
                      <span className="font-semibold text-white">Hotline trực quầy: </span>
                      <span className="font-mono font-bold text-amber-300 text-base">{SUPPORT_ADVISOR.phone}</span> ({SUPPORT_ADVISOR.name})
                    </div>

                    <button
                      onClick={() => setFeedbackState('idle')}
                      className="bg-white/20 hover:bg-white/30 text-white border border-white/30 px-5 py-2.5 rounded-xl font-semibold text-xs transition-all backdrop-blur-sm"
                    >
                      Thử thao tác lại
                    </button>
                  </div>
                </motion.div>
              )}

            </div>

            {/* Bottom Action Menu */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-6 border-t border-white/15">
              <button
                onClick={() => setSelectedTopic(null)}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/25 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all flex items-center space-x-2 active:scale-95 shadow-lg backdrop-blur-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại menu danh sách</span>
              </button>

              <button
                onClick={onBackToHome}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/25 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all flex items-center space-x-2 active:scale-95 shadow-lg backdrop-blur-md"
              >
                <span>Quay lại menu chính</span>
              </button>

              <button
                onClick={onEndConversation}
                className="bg-[#EE0033] hover:bg-[#d6002e] text-white border border-red-400/30 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all flex items-center space-x-2 active:scale-95 shadow-lg backdrop-blur-md"
              >
                <span>Kết thúc cuộc trò chuyện</span>
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
