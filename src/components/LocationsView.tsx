import React, { useState } from 'react';
import { BRANCH_LOCATIONS } from '../data';
import { BranchLocation } from '../types';
import { MapPin, PhoneCall, Clock, Navigation, Building2, ArrowLeft, ExternalLink, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LocationsViewProps {
  onBackToHome: () => void;
}

export const LocationsView: React.FC<LocationsViewProps> = ({ onBackToHome }) => {
  const [selectedBranch, setSelectedBranch] = useState<BranchLocation>(BRANCH_LOCATIONS[0]);

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none text-white">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="px-4 py-1.5 bg-white/15 border border-white/25 text-white font-semibold text-xs rounded-full uppercase tracking-widest mb-3 inline-block backdrop-blur-md shadow-lg">
          Mạng Lưới Chi Nhánh & Quầy Giao Dịch
        </span>
        <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-white mb-3">
          7 Trụ Sở & PGD <span className="font-bold">Bắc Phú Thọ</span>
        </h1>
        <p className="text-white/70 text-sm sm:text-base font-light">
          Chạm vào chi nhánh bên trái để tra cứu địa chỉ chi tiết và định vị bản đồ Google Maps trực quan
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        
        {/* Left List Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-3.5 max-h-[700px] overflow-y-auto pr-1 no-scrollbar">
          {BRANCH_LOCATIONS.map((branch) => {
            const isSelected = selectedBranch.id === branch.id;
            return (
              <motion.div
                key={branch.id}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedBranch(branch)}
                className={`p-5 rounded-3xl cursor-pointer transition-all duration-300 border flex items-start gap-4 ${
                  isSelected
                    ? 'bg-white/25 backdrop-blur-xl border-white/50 shadow-2xl shadow-black/20 translate-x-1'
                    : 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 text-white/80'
                }`}
              >
                <div className={`p-3 rounded-2xl flex-shrink-0 transition-colors ${
                  isSelected ? 'bg-[#C8102E] text-white shadow-md' : 'bg-white/10 text-white/70'
                }`}>
                  {branch.id === 1 ? <Building2 className="w-6 h-6" /> : <MapPin className="w-6 h-6" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded ${
                      branch.id === 1 ? 'bg-amber-400/30 text-amber-200 border border-amber-400/30' : 'bg-white/10 text-white/60'
                    }`}>
                      {branch.id === 1 ? 'Trụ sở chính' : `PGD số 0${branch.id - 1}`}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />}
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-white mb-1 leading-snug truncate">
                    {branch.name}
                  </h3>
                  <p className="text-xs text-white/70 line-clamp-2 font-light leading-relaxed">
                    {branch.address}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Map & Detail Column (7 Cols) */}
        <motion.div 
          key={selectedBranch.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-7 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[36px] p-6 sm:p-8 shadow-2xl flex flex-col justify-between"
        >
          {/* Branch Header Detail */}
          <div className="mb-6 pb-6 border-b border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <span className="px-3 py-1 bg-[#00529B] text-white text-xs font-bold rounded-xl border border-blue-400/30 tracking-wider uppercase">
                Điểm giao dịch VietinBank
              </span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedBranch.name + " " + selectedBranch.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-white bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/15 transition-colors"
              >
                <span>Mở app Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
              {selectedBranch.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white/50 block text-[11px] uppercase tracking-wider">Địa chỉ</span>
                  <span className="text-white font-medium leading-relaxed">{selectedBranch.address}</span>
                </div>
              </div>

              <div className="space-y-3">
                {selectedBranch.phone && (
                  <div className="flex items-center gap-3">
                    <PhoneCall className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <div>
                      <span className="text-white/50 block text-[11px] uppercase tracking-wider">Điện thoại liên hệ</span>
                      <span className="text-white font-mono font-bold">{selectedBranch.phone}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50 block text-[11px] uppercase tracking-wider">Giờ giao dịch</span>
                    <span className="text-white/90 text-xs leading-relaxed block">{selectedBranch.hours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map Iframe in Glass Container */}
          <div className="relative w-full h-[420px] rounded-3xl overflow-hidden border border-white/20 shadow-inner bg-black/40">
            <iframe
              title={`Bản đồ ${selectedBranch.name}`}
              src={selectedBranch.iframeSrc}
              className="w-full h-full border-0 filter contrast-[1.05]"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15 text-[11px] text-white flex items-center gap-2 pointer-events-none">
              <Navigation className="w-3.5 h-3.5 text-blue-400 animate-spin" />
              <span>Bản đồ tương tác trực tuyến Google Maps</span>
            </div>
          </div>
        </motion.div>

      </div>

      <div className="flex justify-center">
        <button
          onClick={onBackToHome}
          className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-sm backdrop-blur-md shadow-lg transition-all active:scale-95 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại menu chính</span>
        </button>
      </div>

    </div>
  );
};
