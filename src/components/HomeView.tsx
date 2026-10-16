import React from 'react';
import { MapPin, Calendar, Clock, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface HomeViewProps {
  onExploreGames: () => void;
  onOpenJoin: () => void;
}

export function HomeView({ onExploreGames, onOpenJoin }: HomeViewProps) {
  return (
    <div id="home-view" className="max-w-3xl mx-auto space-y-9 animate-in fade-in duration-300">
      {/* Hero Welcome Section */}
      <section className="pt-2 pb-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-sans mb-1.5">
          Welcome to Board Game Society! 🎲
        </h2>
        <div className="flex items-center gap-1.5 text-sm text-neutral-500 font-medium mb-3">
          <MapPin className="w-4 h-4 text-neutral-400" />
          <span>North Bengaluru • Near Hebbal</span>
        </div>

        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-6 font-normal">
          We gather weekly to play board games. Whether you&apos;re a complete beginner or a seasoned strategist, there&apos;s a seat at the table for you. Open to ages 18+. No experience required. Bring your enthusiasm, learn new games, and let&apos;s roll!
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            id="btn-home-join"
            onClick={() => {
              trackEvent('join_whatsapp_click', { source: 'hero' });
              onOpenJoin();
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors cursor-pointer shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            Join WhatsApp Group
          </button>

          <button
            id="btn-home-explore-games"
            onClick={() => {
              trackEvent('explore_games_click', { source: 'hero' });
              onExploreGames();
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-neutral-100 text-neutral-900 font-medium text-sm border border-neutral-200 transition-colors cursor-pointer"
          >
            Browse Game Library
            <ArrowRight className="w-4 h-4 text-neutral-500" />
          </button>
        </div>
      </section>

      {/* Weekly Schedule Section */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-neutral-900" />
          <h3 className="text-base sm:text-lg font-bold text-neutral-900">Weekly Schedule</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Thursday */}
          <div className="bg-white rounded-lg border border-neutral-200 p-4 flex flex-col justify-between hover:border-neutral-300 transition-colors">
            <h4 className="font-bold text-neutral-900 text-base">Thursday</h4>
            <div className="mt-3 pt-3 border-t border-neutral-100 space-y-1 text-xs text-neutral-600">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-neutral-400" />
                <span className="font-medium text-neutral-800">8:00 PM – 10:00 PM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <a
                  href="https://maps.app.goo.gl/ycY4wVSU9cyQhRRM9"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-2 hover:text-emerald-700 transition-colors text-neutral-700"
                >
                  Dharitri Cafe
                </a>
              </div>
            </div>
          </div>

          {/* Sunday */}
          <div className="bg-white rounded-lg border border-neutral-200 p-4 flex flex-col justify-between hover:border-neutral-300 transition-colors">
            <h4 className="font-bold text-neutral-900 text-base">Sunday</h4>
            <div className="mt-3 pt-3 border-t border-neutral-100 space-y-1 text-xs text-neutral-600">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-neutral-400" />
                <span className="font-medium text-neutral-800">4:00 PM – 6:00 PM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <a
                  href="https://maps.app.goo.gl/ycY4wVSU9cyQhRRM9"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-2 hover:text-emerald-700 transition-colors text-neutral-700"
                >
                  Dharitri Cafe
                </a>
              </div>
            </div>
          </div>

          {/* Custom Plan */}
          <div className="bg-neutral-50 rounded-lg border border-dashed border-neutral-300 p-4 flex flex-col justify-between">
            <h4 className="font-bold text-neutral-900 text-base">Plan your own :)</h4>
            <div className="mt-3 pt-3 border-t border-neutral-200 text-xs text-neutral-600 flex items-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Ping the group anytime to coordinate impromptu sessions or specific games!</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
