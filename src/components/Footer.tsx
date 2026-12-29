import React from 'react';
import { Globe, Instagram, MessageCircle } from 'lucide-react';
import { ResaLogo } from './ResaLogo';
import { trackEvent } from '../lib/analytics';

interface FooterProps {
  onOpenJoin: () => void;
}

export function Footer({ onOpenJoin }: FooterProps) {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 mt-auto" id="app-footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
          {/* Brand & About Resa Games */}
          <div className="max-w-md space-y-2.5">
            <div className="flex items-center gap-2.5">
              <ResaLogo size="sm" />
              <span className="text-xs text-neutral-400">•</span>
              <span className="text-xs font-medium text-neutral-500">
                Board Game Society
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Hosted by <strong className="font-semibold text-neutral-800">Resa Games</strong>, an indie tabletop game studio (creators of <em>Khau Gali</em>) building a welcoming, screen-free board gaming community.
            </p>
          </div>

          {/* Join CTA */}
          <div className="sm:pt-1">
            <button
              type="button"
              onClick={() => {
                trackEvent('join_whatsapp_click', { source: 'footer' });
                onOpenJoin();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-medium text-white transition-colors cursor-pointer shadow-2xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Join WhatsApp Group</span>
            </button>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-neutral-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-500">
          <span>© {new Date().getFullYear()} Resa Games. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://resagames.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-neutral-400" />
              <span>resagames.com</span>
            </a>

            <a
              href="https://www.instagram.com/resa.games"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-neutral-400" />
              <span>@resa.games</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
