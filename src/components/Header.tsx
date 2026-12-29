import React from 'react';
import { MessageCircle } from 'lucide-react';
import { ResaLogo } from './ResaLogo';
import { trackEvent } from '../lib/analytics';

interface HeaderProps {
  onOpenJoin: () => void;
  showJoinCta: boolean;
}

export function Header({ onOpenJoin, showJoinCta }: HeaderProps) {
  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-40" id="app-header">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          {/* Logo */}
          <button
            id="header-logo-btn"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer focus:outline-none"
            aria-label="Scroll to top"
          >
            <ResaLogo size="sm" showText={false} />
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-neutral-900 font-sans group-hover:text-neutral-700 transition-colors leading-tight">
                Board Game Society
              </h1>
              <p className="text-[11px] text-neutral-500 leading-tight hidden sm:block">
                by Resa Games
              </p>
            </div>
          </button>

          {/* Join CTA (only visible after scrolling past hero CTA) */}
          <button
            id="tab-join-header"
            onClick={() => {
              trackEvent('join_whatsapp_click', { source: 'header' });
              onOpenJoin();
            }}
            aria-hidden={!showJoinCta}
            tabIndex={showJoinCta ? 0 : -1}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-200 cursor-pointer shadow-2xs shrink-0 ${
              showJoinCta
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Join Group</span>
          </button>
        </div>
      </div>
    </header>
  );
}
