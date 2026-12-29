import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLocalData } from './lib/useLocalData';
import { initGA, trackPageView, trackEvent } from './lib/analytics';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GameCard } from './components/GameCard';
import { FilterBar } from './components/FilterBar';
import { JoinDialog } from './components/JoinDialog';
import { GameDetailDialog } from './components/GameDetailDialog';
import {
  BoardGame,
  OwnerFilter,
  PlayerCountFilter,
  DurationFilter,
  ComplexityFilter,
  VibeFilter,
} from './types';

export default function App() {
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<BoardGame | null>(null);
  const [showHeaderJoinCta, setShowHeaderJoinCta] = useState(false);
  const heroCtaRef = useRef<HTMLButtonElement | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [ownerFilter, setOwnerFilter] = useState<OwnerFilter>('all');
  const [playerFilter, setPlayerFilter] = useState<PlayerCountFilter>('all');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [complexityFilter, setComplexityFilter] = useState<ComplexityFilter>('all');
  const [vibeFilter, setVibeFilter] = useState<VibeFilter>('all');

  const handleResetFilters = () => {
    setSearchQuery('');
    setOwnerFilter('all');
    setPlayerFilter('all');
    setDurationFilter('all');
    setComplexityFilter('all');
    setVibeFilter('all');
  };

  useEffect(() => {
    initGA();
    trackPageView('/', 'Board Game Society - Games Library');
  }, []);

  useEffect(() => {
    const el = heroCtaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowHeaderJoinCta(!entry.isIntersecting && entry.boundingClientRect.top < 80);
      },
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { games } = useLocalData();

  const filteredGames = games
    .filter((game) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase().trim();
        if (!game.name.toLowerCase().includes(q)) return false;
      }

      if (ownerFilter === 'parag') {
        if (!game.owner.toLowerCase().includes('parag')) return false;
      } else if (ownerFilter === 'dharitri') {
        if (!game.owner.toLowerCase().includes('dharitri')) return false;
      }

      if (playerFilter !== 'all') {
        const min = game.minPlayers;
        const max = game.maxPlayers;
        if (!min || !max) return false;
        if (playerFilter === '6+') {
          if (max < 6) return false;
        } else {
          const count = parseInt(playerFilter, 10);
          if (count < min || count > max) return false;
        }
      }

      if (durationFilter !== 'all') {
        const time = game.playingTime ?? game.maxPlayTime ?? game.minPlayTime;
        if (!time) return false;
        if (durationFilter === 'short' && time > 30) return false;
        if (durationFilter === 'medium' && (time <= 30 || time > 60)) return false;
        if (durationFilter === 'long' && time <= 60) return false;
      }

      if (complexityFilter !== 'all') {
        if (game.complexity !== complexityFilter) return false;
      }

      if (vibeFilter !== 'all') {
        if (!game.vibes?.includes(vibeFilter)) return false;
      }

      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      {/* Sticky Header */}
      <Header onOpenJoin={() => setIsJoinOpen(true)} showJoinCta={showHeaderJoinCta} />

      {/* Main Content */}
      <main className="flex-1 w-full mx-auto">
        {/* Hero Section */}
        <section className="bg-neutral-50 border-b border-neutral-200" id="hero-banner">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 leading-tight">
                Welcome to Board Game Society 🎲
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                A community board game group in North Bengaluru (near Hebbal), open to ages 18+. Browse our library below, and join our WhatsApp group to find the next meetup. No experience required.
              </p>
              <div className="pt-1">
                <button
                  ref={heroCtaRef}
                  id="btn-hero-join"
                  onClick={() => {
                    trackEvent('join_whatsapp_click', { source: 'hero' });
                    setIsJoinOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Join Group for Next Meetup</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Games Library */}
        <div id="games-view" className="space-y-6">
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            ownerFilter={ownerFilter}
            onOwnerFilterChange={setOwnerFilter}
            playerFilter={playerFilter}
            onPlayerFilterChange={setPlayerFilter}
            durationFilter={durationFilter}
            onDurationFilterChange={setDurationFilter}
            complexityFilter={complexityFilter}
            onComplexityFilterChange={setComplexityFilter}
            vibeFilter={vibeFilter}
            onVibeFilterChange={setVibeFilter}
            onResetFilters={handleResetFilters}
            totalGamesCount={games.length}
            filteredGamesCount={filteredGames.length}
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
            {filteredGames.length === 0 ? (
              <div className="text-center py-16 bg-neutral-50 rounded-xl border border-neutral-200">
                <p className="text-sm font-medium text-neutral-600">
                  No games found matching your filters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-3 px-4 py-2 bg-neutral-900 text-white rounded-lg text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
                id="games-grid"
              >
                {filteredGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onSelectGame={(g) => setSelectedGame(g)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer with Resa Games details */}
      <Footer onOpenJoin={() => setIsJoinOpen(true)} />

      {/* Community Join Dialog */}
      <JoinDialog isOpen={isJoinOpen} onClose={() => setIsJoinOpen(false)} />

      {/* Game Detail Dialog */}
      <GameDetailDialog
        game={selectedGame}
        isOpen={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
