import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RegionId } from '../data/hungYenData';

interface HeaderProps {
  onSelectRegionNav: (region: RegionId) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectRegionNav }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRegionLink = (region: RegionId) => {
    setMobileMenuOpen(false);
    onSelectRegionNav(region);
    const el = document.getElementById('explore');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAnchor = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleAnchor('hero');
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
        >
          Hưng Yên · Yên Mỹ
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleAnchor('hero');
            }}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Tổng quan
          </a>
          <button
            type="button"
            onClick={() => handleRegionLink('yen-my')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Yên Mỹ
          </button>
          <button
            type="button"
            onClick={() => handleRegionLink('pho-hien')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Phố Hiến
          </button>
          <a
            href="#cuisine"
            onClick={(e) => {
              e.preventDefault();
              handleAnchor('cuisine');
            }}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ẩm thực
          </a>
          <a
            href="#quiz"
            onClick={(e) => {
              e.preventDefault();
              handleAnchor('quiz');
            }}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Trò chơi đố vui
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleRegionLink('all')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-semibold hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0"
          >
            Bắt đầu hành trình
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-200 bg-white text-stone-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#FAF8F4] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleAnchor('hero')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
          >
            Tổng quan
          </button>
          <button
            type="button"
            onClick={() => handleRegionLink('yen-my')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
          >
            Khám phá Yên Mỹ
          </button>
          <button
            type="button"
            onClick={() => handleRegionLink('pho-hien')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
          >
            Phố Hiến – TP. Hưng Yên
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('cuisine')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
          >
            Góc Ẩm thực
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('quiz')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
          >
            Trò chơi đố vui
          </button>
        </div>
      )}
    </header>
  );
};
