import React, { useState } from 'react';
import { Search, X, SlidersHorizontal, Users, Clock, Brain, Sparkles } from 'lucide-react';
import {
  OwnerFilter,
  PlayerCountFilter,
  DurationFilter,
  ComplexityFilter,
  VibeFilter,
} from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  ownerFilter: OwnerFilter;
  onOwnerFilterChange: (val: OwnerFilter) => void;
  playerFilter: PlayerCountFilter;
  onPlayerFilterChange: (val: PlayerCountFilter) => void;
  durationFilter: DurationFilter;
  onDurationFilterChange: (val: DurationFilter) => void;
  complexityFilter: ComplexityFilter;
  onComplexityFilterChange: (val: ComplexityFilter) => void;
  vibeFilter: VibeFilter;
  onVibeFilterChange: (val: VibeFilter) => void;
  onResetFilters: () => void;
  totalGamesCount?: number;
  filteredGamesCount?: number;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  ownerFilter,
  onOwnerFilterChange,
  playerFilter,
  onPlayerFilterChange,
  durationFilter,
  onDurationFilterChange,
  complexityFilter,
  onComplexityFilterChange,
  vibeFilter,
  onVibeFilterChange,
  onResetFilters,
  totalGamesCount,
  filteredGamesCount,
}: FilterBarProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeAdvancedCount =
    (playerFilter !== 'all' ? 1 : 0) +
    (durationFilter !== 'all' ? 1 : 0) +
    (complexityFilter !== 'all' ? 1 : 0) +
    (vibeFilter !== 'all' ? 1 : 0);

  const isFiltered = Boolean(
    searchQuery.trim() || ownerFilter !== 'all' || activeAdvancedCount > 0
  );

  return (
    <div className="bg-white border-b border-neutral-200 py-3" id="filters-container">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-2.5">
        {/* Top Row: Search + Availability + Mobile Filters Toggle + Count */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 sm:max-w-2xl">
            {/* Search Box */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                id="input-search-games"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search game by name..."
                className="w-full pl-9 pr-9 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-hidden focus:border-neutral-900 focus:bg-white transition-all text-neutral-900 placeholder:text-neutral-400"
              />
              {searchQuery && (
                <button
                  id="btn-clear-search"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 p-0.5 cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Availability + Mobile Filters Button */}
            <div className="flex items-center justify-between gap-2 shrink-0" id="filter-play-at">
              <div className="inline-flex rounded-lg bg-neutral-100 p-0.5 border border-neutral-200/80">
                <button
                  type="button"
                  id="filter-owner-all"
                  onClick={() => onOwnerFilterChange('all')}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    ownerFilter === 'all'
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Anywhere
                </button>
                <button
                  type="button"
                  id="filter-owner-parag"
                  onClick={() => onOwnerFilterChange('parag')}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    ownerFilter === 'parag'
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Meetups only
                </button>
                <button
                  type="button"
                  id="filter-owner-dharitri"
                  onClick={() => onOwnerFilterChange('dharitri')}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    ownerFilter === 'dharitri'
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Play at Cafe
                </button>
              </div>

              {/* Mobile collapsible Filters button */}
              <button
                type="button"
                id="btn-toggle-mobile-filters"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className={`sm:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  mobileFiltersOpen || activeAdvancedCount > 0
                    ? 'bg-neutral-900 text-white border-neutral-900'
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
                {activeAdvancedCount > 0 && (
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-neutral-900 text-[10px] font-bold">
                    {activeAdvancedCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Games count indicator */}
          {totalGamesCount !== undefined && (
            <div className="text-xs text-neutral-500 font-medium shrink-0">
              {isFiltered
                ? `Showing ${filteredGamesCount} of ${totalGamesCount} games`
                : `${totalGamesCount} games in library`}
            </div>
          )}
        </div>

        {/* Second Row: Player Count, Duration, Complexity dropdowns (collapsible on mobile) */}
        <div
          id="advanced-filters-row"
          className={`${
            mobileFiltersOpen ? 'flex' : 'hidden'
          } sm:flex flex-wrap items-center gap-2 pt-1`}
        >
          {/* Players Dropdown */}
          <label className="inline-flex items-center gap-1.5 bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 text-xs text-neutral-700 focus-within:border-neutral-900 focus-within:bg-white transition-colors">
            <Users className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="text-neutral-500 font-medium">Players:</span>
            <select
              id="filter-players"
              aria-label="Filter by player count"
              value={playerFilter}
              onChange={(e) => onPlayerFilterChange(e.target.value as PlayerCountFilter)}
              className="bg-transparent font-medium text-neutral-900 focus:outline-hidden cursor-pointer pr-1"
            >
              <option value="all">Any</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6+">6+</option>
            </select>
          </label>

          {/* Duration Dropdown */}
          <label className="inline-flex items-center gap-1.5 bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 text-xs text-neutral-700 focus-within:border-neutral-900 focus-within:bg-white transition-colors">
            <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="text-neutral-500 font-medium">Duration:</span>
            <select
              id="filter-duration"
              aria-label="Filter by duration"
              value={durationFilter}
              onChange={(e) => onDurationFilterChange(e.target.value as DurationFilter)}
              className="bg-transparent font-medium text-neutral-900 focus:outline-hidden cursor-pointer pr-1"
            >
              <option value="all">Any</option>
              <option value="short">≤ 30m</option>
              <option value="medium">30–60m</option>
              <option value="long">60m+</option>
            </select>
          </label>

          {/* Complexity Dropdown */}
          <label className="inline-flex items-center gap-1.5 bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 text-xs text-neutral-700 focus-within:border-neutral-900 focus-within:bg-white transition-colors">
            <Brain className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="text-neutral-500 font-medium">Complexity:</span>
            <select
              id="filter-complexity"
              aria-label="Filter by complexity"
              value={complexityFilter}
              onChange={(e) => onComplexityFilterChange(e.target.value as ComplexityFilter)}
              className="bg-transparent font-medium text-neutral-900 focus:outline-hidden cursor-pointer pr-1"
            >
              <option value="all">Any</option>
              <option value="Easy">Easy</option>
              <option value="Light-Medium">Light-Medium</option>
              <option value="Medium-Heavy">Medium-Heavy</option>
              <option value="Heavy">Heavy</option>
            </select>
          </label>

          {/* Vibe Dropdown */}
          <label className="inline-flex items-center gap-1.5 bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 text-xs text-neutral-700 focus-within:border-neutral-900 focus-within:bg-white transition-colors">
            <Sparkles className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="text-neutral-500 font-medium">Vibe:</span>
            <select
              id="filter-vibe"
              aria-label="Filter by vibe"
              value={vibeFilter}
              onChange={(e) => onVibeFilterChange(e.target.value as VibeFilter)}
              className="bg-transparent font-medium text-neutral-900 focus:outline-hidden cursor-pointer pr-1"
            >
              <option value="all">Any</option>
              <option value="Party">Party</option>
              <option value="Family">Family</option>
              <option value="Strategy">Strategy</option>
              <option value="Co-op">Co-op</option>
              <option value="Bluffing">Bluffing</option>
            </select>
          </label>

          {/* Clear All Button */}
          {isFiltered && (
            <button
              type="button"
              id="btn-reset-filters"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
