import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <p className="font-display text-xl font-bold text-white">
              Hưng Yên · Yên Mỹ
            </p>
            <p className="mt-2.5 text-sm text-stone-400 leading-relaxed max-w-sm">
              Dự án học tập tương tác của học sinh tìm hiểu về địa lý, di tích lịch sử, làng nghề truyền thống và tinh hoa ẩm thực tỉnh Hưng Yên & huyện Yên Mỹ.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Mục lục nhanh</p>
            <ul className="space-y-1.5 text-stone-400">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  Giới thiệu chung
                </a>
              </li>
              <li>
                <a href="#explore" className="hover:text-white transition-colors">
                  Khu vực Khám phá & Mô hình 3D
                </a>
              </li>
              <li>
                <a href="#cuisine" className="hover:text-white transition-colors">
                  Góc Ẩm thực đặc sắc
                </a>
              </li>
              <li>
                <a href="#quiz" className="hover:text-white transition-colors">
                  Mini-game Thử tài Thổ địa
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Thông tin dự án học tập</p>
            <p className="text-stone-400 leading-relaxed">
              Chuyên đề Giáo dục Địa phương & Du lịch Văn hóa — Dành cho học sinh THCS/THPT và du khách yêu mến vùng đất nhãn lồng Phố Hiến – Yên Mỹ, Việt Nam.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>Dự án học tập Khám phá Du lịch & Ẩm thực Hưng Yên – Yên Mỹ.</p>
          <p>Nội dung biên soạn phục vụ học tập và trải nghiệm văn hóa địa phương.</p>
        </div>
      </div>
    </footer>
  );
};
