import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useDragControls, PanInfo } from 'motion/react';
import { Star, Dices, MessageCircle, MapPin, X, Users, Clock, Brain } from 'lucide-react';
import { BoardGame } from '../types';
import { trackEvent } from '../lib/analytics';
import { formatPlayerCount, formatDuration, getComplexityBadgeClasses } from '../lib/gameStats';

interface GameDetailDialogProps {
  game: BoardGame | null;
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

export function GameDetailDialog({ game, isOpen, onClose }: GameDetailDialogProps) {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MEDIA_QUERY).matches : false
  );
  const dragControls = useDragControls();

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/J8JQz88u0lL0AFTniFGLbk';

  const formatLocationLabel = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('parag')) return 'Meetups only';
    if (lower.includes('dharitri')) return 'Play at Cafe';
    return `Play at: ${name.trim()}`;
  };

  const handleFindPlayersClick = () => {
    if (!game) return;
    trackEvent('find_players_click', {
      game_name: game.name,
      game_id: game.id,
      view: isMobile ? 'bottom_sheet' : 'dialog',
    });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 100 || info.velocity.y > 500) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && game && (
        <motion.div
          key="game-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={game.name}
        >
          <motion.div
            key={isMobile ? 'mobile-sheet' : 'desktop-dialog'}
            id="game-detail-dialog"
            onClick={(e) => e.stopPropagation()}
            initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, scale: 1 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95 }}
            transition={
              isMobile
                ? { type: 'spring', damping: 32, stiffness: 360 }
                : { duration: 0.18, ease: 'easeOut' }
            }
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={handleDragEnd}
            className="bg-white rounded-t-2xl md:rounded-2xl w-full md:max-w-md overflow-hidden shadow-2xl border-t md:border border-neutral-200 flex flex-col max-h-[88dvh] md:max-h-[90vh]"
          >
            {/* Mobile bottom sheet drag handle */}
            <div
              onPointerDown={(e) => {
                if (isMobile) dragControls.start(e);
              }}
              className="md:hidden flex items-center justify-center pt-2.5 pb-2 bg-neutral-900 cursor-grab active:cursor-grabbing touch-none shrink-0"
              aria-hidden="true"
            >
              <div className="w-10 h-1.5 rounded-full bg-white/40" />
            </div>

            {/* Header thumbnail area - showing full picture */}
            <div
              onPointerDown={(e) => {
                if (isMobile) dragControls.start(e);
              }}
              className="relative w-full bg-neutral-900 flex items-center justify-center overflow-hidden border-b border-neutral-100 max-h-[36vh] md:max-h-[60vh] shrink-0 touch-none md:touch-auto"
            >
              {game.thumbnail || game.image ? (
                <img
                  src={game.thumbnail || game.image}
                  alt={game.name}
                  className="w-full h-auto max-h-[36vh] md:max-h-[60vh] object-contain mx-auto pointer-events-none select-none"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="aspect-[16/9] w-full flex items-center justify-center">
                  <Dices className="w-16 h-16 text-neutral-600" />
                </div>
              )}

              {/* Close button */}
              <button
                onClick={onClose}
                onPointerDown={(e) => e.stopPropagation()}
                className="absolute top-2 right-3 md:top-3 w-8 h-8 rounded-full bg-neutral-900/80 hover:bg-neutral-900 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md z-10"
                aria-label="Close game details"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Rating badge */}
              {game.bggRating && (
                <div className="absolute bottom-3 left-3 bg-neutral-900/90 backdrop-blur-xs text-white px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md z-10">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{game.bggRating} BGG Rating</span>
                </div>
              )}
            </div>

            {/* Content body */}
            <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain space-y-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold text-neutral-900 tracking-tight">{game.name}</h3>
                  {game.yearPublished && (
                    <span className="text-xs font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded shrink-0">
                      {game.yearPublished}
                    </span>
                  )}
                </div>

                {/* Play At / Owner Info */}
                <div className="mt-3 space-y-1.5">
                  {game.owners && game.owners.length > 0 ? (
                    game.owners.map((o, idx) => {
                      return (
                        <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200">
                          <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>
                            <strong className="font-semibold text-neutral-900">{formatLocationLabel(o.name)}</strong>
                            {o.note && <span className="text-neutral-500 ml-1 font-normal">({o.note})</span>}
                          </span>
                        </div>
                      );
                    })
                  ) : game.owner && game.owner.includes('&') ? (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong className="font-semibold text-neutral-900">Play at Cafe &amp; Meetups</strong>
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong className="font-semibold text-neutral-900">{formatLocationLabel(game.owner || 'Dharitri Cafe')}</strong>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Specs: Players, Duration, Complexity */}
              {(formatPlayerCount(game) || formatDuration(game) || game.complexity) && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                      <Users className="w-3 h-3 text-neutral-400" />
                      <span>Players</span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-neutral-900 mt-1">
                      {formatPlayerCount(game) || '—'}
                    </div>
                  </div>

                  <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                      <Clock className="w-3 h-3 text-neutral-400" />
                      <span>Duration</span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-neutral-900 mt-1">
                      {formatDuration(game) || '—'}
                    </div>
                  </div>

                  <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                      <Brain className="w-3 h-3 text-neutral-400" />
                      <span>Complexity</span>
                    </div>
                    <div className="mt-1">
                      {game.complexity ? (
                        <span
                          className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[11px] font-semibold leading-tight ${getComplexityBadgeClasses(game.complexity)}`}
                        >
                          {game.complexity}
                        </span>
                      ) : (
                        <span className="text-xs sm:text-sm font-semibold text-neutral-900">—</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Description / Categories if available */}
              {game.description && (
                <div className="space-y-1 text-xs text-neutral-600">
                  <h4 className="font-semibold uppercase tracking-wider text-neutral-500 text-[11px]">About</h4>
                  <p className="line-clamp-4 leading-relaxed">{game.description}</p>
                </div>
              )}
            </div>

            {/* Footer CTA */}
            <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-5 bg-neutral-50 border-t border-neutral-200 flex items-center gap-3 shrink-0">
              <a
                id="btn-dialog-find-players"
                href={WHATSAPP_GROUP_URL}
                onClick={handleFindPlayersClick}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Find players for {game.name}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
