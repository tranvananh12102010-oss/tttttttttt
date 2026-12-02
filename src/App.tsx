import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  MapPin,
  Utensils,
  Compass,
  ChefHat,
} from 'lucide-react';
import {
  CULINARY_ITEMS,
  DESTINATIONS,
  REGION_FILTERS,
  type CulinaryItem,
  type DestinationItem,
  type RegionId,
} from './data/hungYenData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CustomArtwork } from './components/CustomArtwork';
import { DetailModal, type ModalSelection } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';

const HERO_IMAGE = '/src/assets/images/hero_hung_yen_pho_hien_1796201735328.jpg';

const REGIONAL_METRICS = [
  { value: '16+', label: 'Di tích xếp hạng Quốc gia đặc biệt tại Phố Hiến' },
  { value: '97 km²', label: 'Diện tích huyện Yên Mỹ trù phú cây ăn quả & làng nghề' },
  { value: '138', label: 'Vị Đại khoa lưu danh trên bia đá Văn Miếu Xích Đằng' },
  { value: '6', label: 'Đặc sản tiến Vua & món ngon trứ danh vùng châu thổ' },
];

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState<RegionId>('all');
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredDestinations = useMemo(() => {
    if (selectedRegion === 'all') return DESTINATIONS;
    return DESTINATIONS.filter((item) => item.region === selectedRegion);
  }, [selectedRegion]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const scrollToExplore = () => {
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openDestinationModal = (item: DestinationItem) => {
    setModalSelection({ kind: 'destination', item });
  };

  const openCulinaryModal = (item: CulinaryItem) => {
    setModalSelection({ kind: 'culinary', item });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header onSelectRegionNav={setSelectedRegion} />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-xs sm:text-sm font-semibold text-amber-800 tracking-wide">
                  Việt Nam · Tỉnh Hưng Yên & Huyện Yên Mỹ
                </p>
                <h1
                  className="mt-3 font-display font-bold text-stone-900 leading-[1.12] tracking-tight text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  Hành trình khám phá miền di sản Nhãn lồng & Đất học Yên Mỹ
                </h1>
                <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
                  Cùng học sinh và du khách bước vào không gian văn hóa nghìn năm của Phố Hiến cổ kính, những làng nghề trù phú tại Yên Mỹ và tinh hoa ẩm thực tiến Vua bên dòng sông Hồng.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToExplore}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-700 text-white text-sm sm:text-base font-semibold hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Bắt đầu hành trình</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#quiz"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-stone-200 text-stone-800 text-sm sm:text-base font-semibold hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Thử tài Thổ địa</span>
                  </a>
                </div>
              </div>

              {/* Right 16:9 / Full-height Media Carrier */}
              <div className="lg:col-span-6">
                <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-stone-200 bg-stone-200">
                  {!failedImages['hero'] ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Khung cảnh Phố Hiến và vườn nhãn lồng Hưng Yên bên hồ nước tĩnh lặng"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed('hero')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <CustomArtwork variant="chua-chuong" className="w-full h-full" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
                    <p className="text-xs font-medium text-amber-200">
                      Quần thể Di tích Phố Hiến · Cửa ngõ Yên Mỹ
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                      “Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column regional fact strip below Hero split */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200 rounded-2xl overflow-hidden border border-stone-200">
              {REGIONAL_METRICS.map((metric) => (
                <div key={metric.label} className="bg-white p-5 sm:p-6">
                  <p className="font-mono-num text-2xl sm:text-3xl font-bold text-amber-800">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm text-stone-600 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Khu vực Khám phá (Interactive Filtering + 3D Modal Trigger) */}
        <section
          id="explore"
          className="py-16 sm:py-20 border-t border-stone-200 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                  Khu vực Khám phá tương tác
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-stone-900 text-balance">
                  Danh thắng Yên Mỹ & Di sản Hưng Yên
                </h2>
                <p className="mt-3 text-base text-stone-600 leading-relaxed">
                  Chọn khu vực bên dưới để lọc nhanh địa điểm tham quan. Bấm <strong className="font-semibold text-stone-800">Xem chi tiết</strong> ở mỗi thẻ để khám phá lịch sử và xoay mô hình 3D tương tác 360°.
                </p>
              </div>

              {/* Interactive Region Segmented Filter Bar */}
              <div
                role="tablist"
                aria-label="Lọc địa điểm theo khu vực"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F4F1EA] rounded-xl border border-stone-200 shrink-0"
              >
                {REGION_FILTERS.map((filter) => {
                  const isActive = selectedRegion === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedRegion(filter.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-amber-700 text-white shadow-sm'
                          : 'text-stone-700 hover:text-stone-900 hover:bg-white/70'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Destination Cards Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredDestinations.map((place) => (
                <article
                  key={place.id}
                  className="group flex flex-col rounded-2xl bg-[#FAF8F4] border border-stone-200 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* 4:3 Media Header */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 border-b border-stone-200">
                    {place.image && !failedImages[place.id] ? (
                      <img
                        src={place.image}
                        alt={place.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(place.id)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CustomArtwork
                        variant={place.svgVariant || 'hoan-long'}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                    <div>
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-amber-800">
                        <span>{place.regionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-stone-500">{place.categoryLabel}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-stone-900 leading-snug">
                        {place.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                        {place.shortDesc}
                      </p>

                      {/* Required Fields: Highlight Spot & Must-Try Food */}
                      <div className="mt-4 pt-4 border-t border-stone-200/80 space-y-2.5 text-sm">
                        <div className="flex items-start gap-2.5">
                          <Compass className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <p className="text-stone-700 leading-snug">
                            <span className="font-semibold text-stone-900">Nổi bật: </span>
                            {place.highlightSpot}
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Utensils className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <p className="text-stone-700 leading-snug">
                            <span className="font-semibold text-stone-900">Phải thử: </span>
                            {place.mustTryFood}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div>
                      <button
                        type="button"
                        onClick={() => openDestinationModal(place)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-amber-700 transition-colors whitespace-nowrap"
                      >
                        <Box className="w-4 h-4" />
                        <span>Xem chi tiết & Góc nhìn 3D</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Góc Ẩm thực đặc sắc */}
        <section
          id="cuisine"
          className="py-16 sm:py-20 border-t border-stone-200 bg-[#FAF8F4]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                Góc Ẩm thực đặc sắc
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-stone-900 text-balance">
                Tinh hoa hương vị Hưng Yên & Yên Mỹ
              </h2>
              <p className="mt-3 text-base text-stone-600 leading-relaxed">
                Từ những thức quà tiến Vua thanh tao đến món ăn dân dã đậm đà hương quê châu thổ. Bấm vào từng món để xem mô hình 3D, hướng dẫn cách làm đơn giản và gợi ý địa chỉ thưởng thức.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {CULINARY_ITEMS.map((dish, idx) => (
                <article
                  key={dish.id}
                  className="group flex flex-col rounded-2xl bg-white border border-stone-200 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 border-b border-stone-200">
                    {dish.image && !failedImages[dish.id] ? (
                      <img
                        src={dish.image}
                        alt={dish.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(dish.id)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CustomArtwork
                        variant={dish.svgVariant || 'ga-dong-tao'}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-xs font-medium text-amber-800">
                        0{idx + 1}. {dish.originLabel}
                      </p>

                      <h3 className="mt-2 font-display text-xl font-bold text-stone-900 leading-snug">
                        {dish.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                        {dish.shortDesc}
                      </p>

                      <div className="mt-4 pt-4 border-t border-stone-100 flex items-start gap-2.5 text-sm">
                        <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <p className="text-stone-700 leading-snug">
                          <span className="font-semibold text-stone-900">Địa chỉ thưởng thức: </span>
                          {dish.whereToEat}
                        </p>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => openCulinaryModal(dish)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm font-semibold hover:bg-amber-700 hover:text-white hover:border-amber-700 transition-colors whitespace-nowrap"
                      >
                        <ChefHat className="w-4 h-4" />
                        <span>Xem chi tiết, Cách làm & 3D</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mini-game Thử tài Thổ địa */}
        <QuizSection />
      </main>

      <Footer />

      {/* Interactive Detail + Three.js 3D Modal */}
      <DetailModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
      />
    </div>
  );
}
