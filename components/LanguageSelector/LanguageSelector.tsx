'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { LOCALES } from '@/lib/i18n';

const languageNames = {
  en: '🇺🇸 English',
  es: '🇪🇸 Español',
  gn: '🇵🇾 Guaraní'
};

export default function LanguageSelector() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm font-medium text-nordic-dark hover:text-mosque transition-colors"
        aria-expanded={isOpen}
      >
        <span className="material-icons text-sm">language</span>
        {locale.toUpperCase()}
        <span className="material-icons text-sm">{isOpen ? 'expand_less' : 'expand_more'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50 border border-sand">
          {LOCALES.map((l) => (
             <button
              key={l}
              onClick={() => {
                setLocale(l);
                setIsOpen(false);
                window.location.reload(); 
              }}
              className={`block w-full text-left px-4 py-2 text-sm ${
                locale === l ? 'bg-mosque/10 text-mosque font-medium' : 'text-nordic-dark hover:bg-sand/30'
              }`}
            >
              {languageNames[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
