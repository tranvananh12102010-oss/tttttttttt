import React, { useEffect, useState } from 'react';
import {
  X,
  Box,
  BookOpen,
  MapPin,
  Clock,
  Utensils,
  Compass,
  ChefHat,
  Sparkles,
} from 'lucide-react';
import type { CulinaryItem, DestinationItem } from '../data/hungYenData';
import { Scene3DViewer } from './Scene3DViewer';
import { CustomArtwork } from './CustomArtwork';

export type ModalSelection =
  | { kind: 'destination'; item: DestinationItem }
  | { kind: 'culinary'; item: CulinaryItem }
  | null;

interface DetailModalProps {
  selection: ModalSelection;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ selection, onClose }) => {
  const [activeTab, setActiveTab] = useState<'info' | '3d'>('3d');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveTab('3d');
    setActivePhotoIndex(0);
    setImgError(false);
  }, [selection]);

  useEffect(() => {
    if (!selection) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selection, onClose]);

  if (!selection) return null;

  const isDestination = selection.kind === 'destination';
  const item = selection.item;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#FAF8F4] border border-stone-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 bg-white border-b border-stone-200">
          <div className="min-w-0">
            <p className="text-xs font-medium text-amber-800">
              {isDestination
                ? `${selection.item.regionLabel} · ${selection.item.categoryLabel}`
                : selection.item.originLabel}
            </p>
            <h3
              id="detail-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-stone-900 leading-snug"
            >
              {item.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 hover:text-stone-900 transition-colors focus-visible:outline-2 focus-visible:outline-amber-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-2 px-5 py-3 sm:px-7 bg-[#F4F1EA] border-b border-stone-200">
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === '3d'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>Góc nhìn 3D tương tác</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'info'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {isDestination
                ? 'Lịch sử, Văn hóa & Mẹo du lịch'
                : 'Hương vị, Cách làm & Thưởng thức'}
            </span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
          {activeTab === '3d' ? (
            <div className="space-y-4">
              <Scene3DViewer
                sceneType={item.scene3dType}
                hotspots={item.hotspots3d}
                title={item.name}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl bg-white border border-stone-200 p-4">
                  <p className="text-xs font-semibold text-stone-500 flex items-center gap-1.5">
                    {isDestination ? (
                      <>
                        <Compass className="w-4 h-4 text-amber-700" />
                        <span>Điểm nhấn không gian</span>
                      </>
                    ) : (
                      <>
                        <MapPin className="w-4 h-4 text-amber-700" />
                        <span>Địa điểm thưởng thức gợi ý</span>
                      </>
                    )}
                  </p>
                  <p className="mt-1.5 text-sm text-stone-800 leading-relaxed">
                    {isDestination
                      ? selection.item.highlightSpot
                      : selection.item.whereToEat}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-stone-200 p-4">
                  <p className="text-xs font-semibold text-stone-500 flex items-center gap-1.5">
                    <Utensils className="w-4 h-4 text-amber-700" />
                    <span>
                      {isDestination ? 'Đặc sản nhất định phải thử' : 'Hương vị đặc trưng'}
                    </span>
                  </p>
                  <p className="mt-1.5 text-sm text-stone-800 leading-relaxed">
                    {isDestination
                      ? selection.item.mustTryFood
                      : selection.item.shortDesc}
                  </p>
                </div>
              </div>
            </div>
          ) : isDestination ? (
            <div className="space-y-6">
              {/* Visual + Quick summary */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-stretch">
                <div className="md:col-span-2 flex flex-col gap-2.5">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                    {(() => {
                      const photos =
                        selection.item.galleryImages &&
                        selection.item.galleryImages.length > 0
                          ? selection.item.galleryImages
                          : selection.item.image
                          ? [selection.item.image]
                          : [];
                      const currentPhoto = photos[activePhotoIndex] || photos[0];
                      if (currentPhoto && !imgError) {
                        return (
                          <img
                            src={currentPhoto}
                            alt={`${selection.item.name} - ảnh ${activePhotoIndex + 1}`}
                            referrerPolicy="no-referrer"
                            onError={() => setImgError(true)}
                            className="w-full h-full object-cover"
                          />
                        );
                      }
                      return (
                        <CustomArtwork
                          variant={selection.item.svgVariant || 'hoan-long'}
                          className="w-full h-full object-cover"
                        />
                      );
                    })()}
                  </div>

                  {selection.item.galleryImages &&
                    selection.item.galleryImages.length > 1 && (
                      <div className="grid grid-cols-3 gap-2">
                        {selection.item.galleryImages.map((src, idx) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => {
                              setActivePhotoIndex(idx);
                              setImgError(false);
                            }}
                            className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-opacity ${
                              idx === activePhotoIndex
                                ? 'border-amber-700 opacity-100'
                                : 'border-stone-200 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={src}
                              alt={`${selection.item.name} góc chụp ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                </div>
                <div className="md:col-span-3 rounded-xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-stone-900 text-base">
                      Giới thiệu tổng quan
                    </h4>
                    <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                      {selection.item.shortDesc}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-stone-100 text-xs">
                    <div>
                      <span className="font-semibold text-stone-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-700" />
                        Thời điểm lý tưởng
                      </span>
                      <p className="mt-1 text-stone-800 font-medium">
                        {selection.item.bestTime}
                      </p>
                    </div>
                    <div>
                      <span className="font-semibold text-stone-500 flex items-center gap-1">
                        <Utensils className="w-3.5 h-3.5 text-amber-700" />
                        Món ngon nên thử
                      </span>
                      <p className="mt-1 text-stone-800 font-medium">
                        {selection.item.mustTryFood}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* History & Culture */}
              <section className="rounded-xl bg-white border border-stone-200 p-5">
                <h4 className="font-display text-lg font-bold text-stone-900">
                  Giá trị Lịch sử & Văn hóa
                </h4>
                <div className="mt-3 space-y-3">
                  {selection.item.historyCulture.map((paragraph, i) => (
                    <p key={i} className="text-sm text-stone-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              {/* Architecture & Travel Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <section className="rounded-xl bg-white border border-stone-200 p-5">
                  <h4 className="font-display text-lg font-bold text-stone-900">
                    Điểm tham quan nổi bật
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
                    {selection.item.architectureHighlights.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono-num text-xs font-semibold text-amber-800 mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-xl bg-white border border-stone-200 p-5">
                  <h4 className="font-display text-lg font-bold text-stone-900">
                    Mẹo đi du lịch cho học sinh & du khách
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
                    {selection.item.travelTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono-num text-xs font-semibold text-emerald-700 mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          ) : (
            /* Culinary Item Info */
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-stretch">
                <div className="md:col-span-2 flex flex-col gap-2.5">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                    {(() => {
                      const photos =
                        selection.item.galleryImages &&
                        selection.item.galleryImages.length > 0
                          ? selection.item.galleryImages
                          : selection.item.image
                          ? [selection.item.image]
                          : [];
                      const currentPhoto = photos[activePhotoIndex] || photos[0];
                      if (currentPhoto && !imgError) {
                        return (
                          <img
                            src={currentPhoto}
                            alt={`${selection.item.name} - ảnh ${activePhotoIndex + 1}`}
                            referrerPolicy="no-referrer"
                            onError={() => setImgError(true)}
                            className="w-full h-full object-cover"
                          />
                        );
                      }
                      return (
                        <CustomArtwork
                          variant={selection.item.svgVariant || 'ga-dong-tao'}
                          className="w-full h-full object-cover"
                        />
                      );
                    })()}
                  </div>

                  {selection.item.galleryImages &&
                    selection.item.galleryImages.length > 1 && (
                      <div className="grid grid-cols-3 gap-2">
                        {selection.item.galleryImages.map((src, idx) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => {
                              setActivePhotoIndex(idx);
                              setImgError(false);
                            }}
                            className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-opacity ${
                              idx === activePhotoIndex
                                ? 'border-amber-700 opacity-100'
                                : 'border-stone-200 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={src}
                              alt={`${selection.item.name} góc chụp ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                </div>
                <div className="md:col-span-3 rounded-xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-stone-900 text-base flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-700" />
                      <span>Mô tả hương vị</span>
                    </h4>
                    <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                      {selection.item.flavorDesc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-100 text-xs">
                    <span className="font-semibold text-stone-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-700" />
                      Địa điểm thưởng thức tại địa phương
                    </span>
                    <p className="mt-1 text-stone-800 font-medium text-sm">
                      {selection.item.whereToEat}
                    </p>
                  </div>
                </div>
              </div>

              {/* Simple Recipe */}
              <section className="rounded-xl bg-white border border-stone-200 p-5">
                <h4 className="font-display text-lg font-bold text-stone-900 flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-amber-700" />
                  <span>Hướng dẫn cách làm đơn giản nhất</span>
                </h4>
                <ol className="mt-3 space-y-2.5 text-sm text-stone-700">
                  {selection.item.simpleRecipe.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              {/* How to enjoy & Travel tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <section className="rounded-xl bg-white border border-stone-200 p-5">
                  <h4 className="font-display text-lg font-bold text-stone-900">
                    Cách thưởng thức chuẩn vị
                  </h4>
                  <p className="mt-3 text-sm text-stone-700 leading-relaxed">
                    {selection.item.howToEnjoy}
                  </p>
                </section>

                <section className="rounded-xl bg-white border border-stone-200 p-5">
                  <h4 className="font-display text-lg font-bold text-stone-900">
                    Mẹo đi du lịch & Mua làm quà
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-stone-700">
                    {selection.item.travelTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono-num text-xs font-semibold text-amber-800 mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
