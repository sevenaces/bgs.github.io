import { BoardGame, ComplexityLevel } from '../types';

export function formatPlayerCount(game: BoardGame, verbose = false): string | null {
  if (!game.minPlayers && !game.maxPlayers) return null;
  const min = game.minPlayers ?? game.maxPlayers!;
  const max = game.maxPlayers ?? game.minPlayers!;
  const range = min === max ? `${min}` : `${min}–${max}`;
  if (!verbose) return range;
  return max === 1 ? `${range} Player` : `${range} Players`;
}

export function formatDuration(game: BoardGame, verbose = false): string | null {
  if (game.minPlayTime && game.maxPlayTime && game.minPlayTime !== game.maxPlayTime) {
    return verbose
      ? `${game.minPlayTime}–${game.maxPlayTime} mins`
      : `${game.minPlayTime}–${game.maxPlayTime}m`;
  }
  const time = game.playingTime ?? game.maxPlayTime ?? game.minPlayTime;
  if (!time) return null;
  return verbose ? `${time} mins` : `${time}m`;
}

export function getComplexityBadgeClasses(complexity?: ComplexityLevel): string {
  switch (complexity) {
    case 'Easy':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Light-Medium':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'Medium-Heavy':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Heavy':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    default:
      return 'bg-neutral-100 text-neutral-600 border-neutral-200';
  }
}
