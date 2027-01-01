import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  LayoutTemplate,
  Link2,
  MapPin,
  Plus,
  Search,
  Share2,
  Sparkles,
  Star,
  Trash2,
  Type,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { GAMES } from '../data/games';
import {
  ComplexityFilter,
  DurationFilter,
  OwnerFilter,
  PlayerCountFilter,
  VibeFilter,
} from '../types';
import {
  ASPECT_RATIO_PRESETS,
  AspectRatioId,
  PosterGameItem,
  PosterVariant,
  getAspectPreset,
  renderPoster,
} from '../lib/posterRenderer';
import { ResaLogo } from '../components/ResaLogo';

const DEFAULT_TITLE = 'working\ntogether';
const DEFAULT_DESCRIPTION =
  'Kick off the New Year with teamwork, laughs, and zero screens. Instead of playing against each other, you and your table will team up to beat the game together. No rules prep is needed. Register, show up and play!';

const ACCENT_PRESETS = [
  { label: 'Resa Pink', value: '#F70063' },
  { label: 'Tangerine', value: '#FF5A1F' },
  { label: 'Emerald', value: '#10B981' },
  { label: 'Electric Blue', value: '#3B82F6' },
  { label: 'Amber', value: '#F59E0B' },
  { label: 'Violet', value: '#A855F7' },
];

const BUILTIN_FONTS = [
  { label: 'Super Toast (Default)', value: 'Super Toast' },
  { label: 'Lilita One (Chunky Poster)', value: 'Lilita One' },
  { label: 'Fredoka (Playful Rounded)', value: 'Fredoka' },
  { label: 'Titan One (Bold Display)', value: 'Titan One' },
  { label: 'Plus Jakarta Sans (Clean)', value: 'Plus Jakarta Sans' },
];

function getInitialSelectedGames(): PosterGameItem[] {
  const preferredNames = [
    'just one',
    'mysterium park',
    'pandemic',
    'bomb busters',
    'sky team',
    'the crew',
  ];

  const found: PosterGameItem[] = [];
  for (const pref of preferredNames) {
    const match = GAMES.find((g) => g.name.toLowerCase().includes(pref));
    if (match && !found.some((f) => f.id === match.id)) {
      found.push({
        id: match.id,
        name: match.name,
        thumbnail: match.thumbnail,
      });
    }
  }

  if (found.length > 0) return found;

  return GAMES.slice(0, 5).map((g) => ({
    id: g.id,
    name: g.name,
    thumbnail: g.thumbnail,
  }));
}

export function PosterBuilder() {
  const [variant, setVariant] = useState<PosterVariant>('showcase');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioId>('ig-portrait');
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [description, setDescription] = useState(DEFAULT_DESCRIPTION);
  const [selectedGames, setSelectedGames] = useState<PosterGameItem[]>(getInitialSelectedGames);
  const [accentColor, setAccentColor] = useState('#F70063');
  const [titleFont, setTitleFont] = useState('Super Toast');
  const [customFontName, setCustomFontName] = useState<string | null>(null);
  const [showLogo, setShowLogo] = useState(true);
  const [titleTilt, setTitleTilt] = useState(true);
  const [squareBoxArt, setSquareBoxArt] = useState(false);

  const [whenText, setWhenText] = useState('Sat, 2 Jun 3pm onwards');
  const [whereText, setWhereText] = useState('Dharitri Cafe, Sahakar Nagar');
  const [registrationUrl, setRegistrationUrl] = useState('https://bgs.resagames.com');

  const [searchQuery, setSearchQuery] = useState('');
  const [ownerFilter, setOwnerFilter] = useState<OwnerFilter>('all');
  const [playerFilter, setPlayerFilter] = useState<PlayerCountFilter>('all');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [complexityFilter, setComplexityFilter] = useState<ComplexityFilter>('all');
  const [vibeFilter, setVibeFilter] = useState<VibeFilter>('all');

  const isFiltered = Boolean(
    searchQuery.trim() ||
      ownerFilter !== 'all' ||
      playerFilter !== 'all' ||
      durationFilter !== 'all' ||
      complexityFilter !== 'all' ||
      vibeFilter !== 'all'
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setOwnerFilter('all');
    setPlayerFilter('all');
    setDurationFilter('all');
    setComplexityFilter('all');
    setVibeFilter('all');
  };

  const [showCustomGameForm, setShowCustomGameForm] = useState(false);
  const [customGameName, setCustomGameName] = useState('');
  const [customGameThumb, setCustomGameThumb] = useState<string | undefined>(undefined);

  const [isExporting, setIsExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mobileCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const qrContainerRef = useRef<HTMLDivElement | null>(null);
  const fontInputRef = useRef<HTMLInputElement | null>(null);
  const customImgInputRef = useRef<HTMLInputElement | null>(null);

  const selectedIds = useMemo(
    () => new Set(selectedGames.map((g) => g.id)),
    [selectedGames]
  );

  const visibleShowcaseIds = useMemo(
    () => selectedGames.filter((g) => !g.hideThumbnail).map((g) => g.id),
    [selectedGames]
  );

  const centerGameId =
    visibleShowcaseIds.length > 0
      ? visibleShowcaseIds[Math.floor(visibleShowcaseIds.length / 2)]
      : null;

  const filteredLibrary = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return GAMES.filter((game) => {
      if (q && !game.name.toLowerCase().includes(q)) return false;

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
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [
    searchQuery,
    ownerFilter,
    playerFilter,
    durationFilter,
    complexityFilter,
    vibeFilter,
  ]);

  const activePreset = getAspectPreset(aspectRatio);

  const getCurrentConfig = () => {
    const qrCanvas = qrContainerRef.current?.querySelector('canvas') ?? null;
    return {
      variant,
      aspectRatio,
      title,
      description,
      games: selectedGames,
      accentColor,
      titleFont,
      showLogo,
      titleTilt,
      noCropBoxes: !squareBoxArt,
      logistics: {
        when: whenText,
        where: whereText,
        registrationUrl,
      },
      qrCanvas,
    };
  };

  useEffect(() => {
    const desktopCanvas = canvasRef.current;
    const mobileCanvas = mobileCanvasRef.current;
    if (!desktopCanvas && !mobileCanvas) return;
    let cancelled = false;

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      const cfg = getCurrentConfig();
      if (desktopCanvas) renderPoster(desktopCanvas, cfg);
      if (mobilePreviewOpen && mobileCanvas) renderPoster(mobileCanvas, cfg);
    }, 35);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    variant,
    aspectRatio,
    title,
    description,
    selectedGames,
    accentColor,
    titleFont,
    showLogo,
    titleTilt,
    squareBoxArt,
    whenText,
    whereText,
    registrationUrl,
    mobilePreviewOpen,
  ]);

  const toggleLibraryGame = (game: (typeof GAMES)[number]) => {
    setSelectedGames((prev) => {
      if (prev.some((g) => g.id === game.id)) {
        return prev.filter((g) => g.id !== game.id);
      }
      return [
        ...prev,
        {
          id: game.id,
          name: game.name,
          thumbnail: game.thumbnail,
        },
      ];
    });
  };

  const moveGame = (index: number, direction: -1 | 1) => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= selectedGames.length) return;
    setSelectedGames((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
  };

  const makeCenterGame = (index: number) => {
    const targetGame = selectedGames[index];
    if (!targetGame || targetGame.hideThumbnail) return;
    if (visibleShowcaseIds.length <= 1) return;
    const centerVisId = visibleShowcaseIds[Math.floor(visibleShowcaseIds.length / 2)];
    const targetIdx = selectedGames.findIndex((g) => g.id === centerVisId);
    if (targetIdx === -1 || index === targetIdx) return;
    setSelectedGames((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(targetIdx, 0, item);
      return copy;
    });
  };

  const toggleHideThumbnail = (id: string) => {
    setSelectedGames((prev) => {
      const target = prev.find((g) => g.id === id);
      if (!target) return prev;
      const nextHidden = !target.hideThumbnail;
      const updated = { ...target, hideThumbnail: nextHidden };
      const others = prev.filter((g) => g.id !== id);
      if (nextHidden) {
        // Move hidden (list-only) games to the right end of the lineup
        return [...others, updated];
      }
      // When un-hiding, place right after the last visible game
      const firstHiddenIdx = others.findIndex((g) => g.hideThumbnail);
      if (firstHiddenIdx === -1) {
        return [...others, updated];
      }
      return [
        ...others.slice(0, firstHiddenIdx),
        updated,
        ...others.slice(firstHiddenIdx),
      ];
    });
  };

  const removeGame = (id: string) => {
    setSelectedGames((prev) => prev.filter((g) => g.id !== id));
  };

  const handleUploadCustomFont = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buffer = await file.arrayBuffer();
      const familyName = `CustomPosterFont_${Date.now()}`;
      const face = new FontFace(familyName, buffer);
      const loaded = await face.load();
      document.fonts.add(loaded);
      setCustomFontName(file.name.replace(/\.[^.]+$/, ''));
      setTitleFont(familyName);
    } catch {
      alert('Could not load that font file. Please use a valid .ttf, .otf, or .woff2 file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleCustomGameImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomGameThumb(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomGame = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customGameName.trim();
    if (!trimmed) return;
    setSelectedGames((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: trimmed,
        thumbnail: customGameThumb,
      },
    ]);
    setCustomGameName('');
    setCustomGameThumb(undefined);
    setShowCustomGameForm(false);
    if (customImgInputRef.current) {
      customImgInputRef.current.value = '';
    }
  };

  const getExportFilename = () => {
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'event';
    const suffix = variant === 'logistics' ? '-details' : '';
    return `${slug}${suffix}-${activePreset.id}.png`;
  };

  const handleDownloadPng = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsExporting(true);
    try {
      await renderPoster(canvas, getCurrentConfig());

      const link = document.createElement('a');
      link.download = getExportFilename();
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !navigator.clipboard || typeof ClipboardItem === 'undefined') {
      alert('Direct image copy is not supported in this browser. Use Download PNG instead.');
      return;
    }
    setIsExporting(true);
    try {
      await renderPoster(canvas, getCurrentConfig());

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png')
      );
      if (!blob) return;
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Could not copy image to clipboard. Try Download PNG instead.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsExporting(true);
    try {
      await renderPoster(canvas, getCurrentConfig());

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png')
      );
      if (!blob) return;

      const file = new File([blob], getExportFilename(), { type: 'image/png' });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: title.replace(/\n+/g, ' ').trim() || 'Board Game Society Event',
        });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
      } else {
        // Fallback for desktop browsers without Web Share file support
        const link = document.createElement('a');
        link.download = file.name;
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } catch (err) {
      // Ignore user-cancelled share sheet
      if (err instanceof DOMException && err.name === 'AbortError') return;
      alert('Could not open share sheet. Try Download PNG instead.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ResaLogo dark size="sm" showText={false} />
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white">
              Poster Builder
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setMobilePreviewOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F70063] hover:bg-[#d90057] text-white transition-colors cursor-pointer shadow-sm"
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
        </div>
      </header>

      {/* Studio Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Hidden QR Code Canvas used as crisp source for poster rendering */}
          <div ref={qrContainerRef} className="sr-only" aria-hidden="true">
            {registrationUrl.trim() && (
              <QRCodeCanvas
                value={registrationUrl.trim()}
                size={320}
                level="M"
                bgColor="#FFFFFF"
                fgColor="#0A0A0A"
              />
            )}
          </div>

          {/* Poster Variant & Aspect Ratio */}
          <section className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-4 sm:p-5 space-y-4">
            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <LayoutTemplate className="w-4 h-4 text-[#F70063]" />
                Poster Variant
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setVariant('showcase')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    variant === 'showcase'
                      ? 'bg-[#F70063]/15 border-[#F70063] ring-1 ring-[#F70063]/40'
                      : 'bg-neutral-950/70 border-neutral-800 hover:border-neutral-600'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-semibold text-white">Showcase</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    Title, description, game boxes &amp; lineup
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setVariant('logistics')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    variant === 'logistics'
                      ? 'bg-[#F70063]/15 border-[#F70063] ring-1 ring-[#F70063]/40'
                      : 'bg-neutral-950/70 border-neutral-800 hover:border-neutral-600'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    Event + Logistics
                  </div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    Date, venue &amp; Register QR above games
                  </div>
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-400">Aspect Ratio</span>
                <span className="text-[11px] text-neutral-500">{activePreset.description}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {ASPECT_RATIO_PRESETS.map((preset) => {
                  const isActive = preset.id === aspectRatio;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setAspectRatio(preset.id)}
                      className={`px-2.5 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#F70063]/15 border-[#F70063] text-white ring-1 ring-[#F70063]/40'
                          : 'bg-neutral-950/70 border-neutral-800 text-neutral-300 hover:border-neutral-600'
                      }`}
                    >
                      <div className="text-xs font-semibold leading-tight">
                        {preset.shortLabel}
                      </div>
                      <div className="text-[10px] text-neutral-400 mt-0.5">
                        {preset.ratioText}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Logistics Fields (shown in Logistics variant) */}
          {variant === 'logistics' && (
            <section className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-4 sm:p-5 space-y-3.5">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#F70063]" />
                Logistics Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="poster-when"
                    className="block text-xs font-medium text-neutral-400 mb-1.5"
                  >
                    When
                  </label>
                  <input
                    id="poster-when"
                    type="text"
                    value={whenText}
                    onChange={(e) => setWhenText(e.target.value)}
                    placeholder="Sat, 2 Jun 3pm onwards"
                    className="w-full rounded-xl bg-neutral-950 border border-neutral-800 focus:border-[#F70063] focus:outline-none px-3.5 py-2 text-sm text-white placeholder-neutral-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="poster-where"
                    className="flex items-center gap-1 text-xs font-medium text-neutral-400 mb-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Where</span>
                  </label>
                  <input
                    id="poster-where"
                    type="text"
                    value={whereText}
                    onChange={(e) => setWhereText(e.target.value)}
                    placeholder="Dharitri Cafe, Sahakar Nagar"
                    className="w-full rounded-xl bg-neutral-950 border border-neutral-800 focus:border-[#F70063] focus:outline-none px-3.5 py-2 text-sm text-white placeholder-neutral-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="poster-reg-url"
                  className="flex items-center gap-1 text-xs font-medium text-neutral-400 mb-1.5"
                >
                  <Link2 className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Registration Link (generates QR code)</span>
                </label>
                <input
                  id="poster-reg-url"
                  type="url"
                  value={registrationUrl}
                  onChange={(e) => setRegistrationUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl bg-neutral-950 border border-neutral-800 focus:border-[#F70063] focus:outline-none px-3.5 py-2 text-sm text-white placeholder-neutral-600"
                />
                <p className="text-[11px] text-neutral-500 mt-1">
                  Leave empty to hide the QR code.
                </p>
              </div>
            </section>
          )}

          {/* Event Text Section */}
          <section className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Type className="w-4 h-4 text-[#F70063]" />
                Event Copy
              </h2>
              <span className="text-xs text-neutral-500">Use Enter for manual line breaks</span>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="poster-title"
                  className="block text-xs font-medium text-neutral-400 mb-1.5"
                >
                  Event Title
                </label>
                <textarea
                  id="poster-title"
                  rows={2}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="working&#10;together"
                  className="w-full rounded-xl bg-neutral-950 border border-neutral-800 focus:border-[#F70063] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 resize-y"
                />
              </div>

              <div>
                <label
                  htmlFor="poster-description"
                  className="block text-xs font-medium text-neutral-400 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="poster-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the meetup vibe, theme, and how to join..."
                  className="w-full rounded-xl bg-neutral-950 border border-neutral-800 focus:border-[#F70063] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 resize-y"
                />
              </div>
            </div>

            {/* Styling Row */}
            <div className="pt-2 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Accent Color */}
              <div>
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Accent Color
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {ACCENT_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      title={preset.label}
                      onClick={() => setAccentColor(preset.value)}
                      className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                        accentColor.toLowerCase() === preset.value.toLowerCase()
                          ? 'ring-2 ring-white ring-offset-2 ring-offset-neutral-900 scale-110'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.value }}
                    />
                  ))}
                  <label
                    title="Custom color"
                    className="w-6 h-6 rounded-full border border-neutral-700 bg-neutral-800 flex items-center justify-center cursor-pointer overflow-hidden relative"
                  >
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="opacity-0 absolute inset-0 cursor-pointer"
                    />
                    <Plus className="w-3.5 h-3.5 text-neutral-300" />
                  </label>
                </div>
              </div>

              {/* Font + Toggles */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-neutral-400">Title Font</span>
                  <button
                    type="button"
                    onClick={() => fontInputRef.current?.click()}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload .ttf/.woff2</span>
                  </button>
                  <input
                    ref={fontInputRef}
                    type="file"
                    accept=".ttf,.otf,.woff,.woff2"
                    onChange={handleUploadCustomFont}
                    className="hidden"
                  />
                </div>
                <select
                  value={titleFont}
                  onChange={(e) => setTitleFont(e.target.value)}
                  className="w-full rounded-lg bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-xs text-white focus:border-[#F70063] focus:outline-none"
                >
                  {BUILTIN_FONTS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                  {customFontName && (
                    <option value={titleFont}>Custom: {customFontName}</option>
                  )}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-neutral-300">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showLogo}
                  onChange={(e) => setShowLogo(e.target.checked)}
                  className="rounded accent-[#F70063]"
                />
                <span>Show Resa Logo</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={titleTilt}
                  onChange={(e) => setTitleTilt(e.target.checked)}
                  className="rounded accent-[#F70063]"
                />
                <span>Playful Title Tilt</span>
              </label>
            </div>
          </section>

          {/* Selected Games Order Section */}
          <section className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F70063]" />
                  Selected Lineup ({selectedGames.length})
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Ordered left → right. Click the eye icon to list a game&apos;s name only without its thumbnail.
                </p>
              </div>
              {selectedGames.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedGames([])}
                  className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {selectedGames.length === 0 ? (
              <div className="rounded-xl border border-dashed border-neutral-800 py-6 text-center text-xs text-neutral-500">
                Pick games from your library below to populate the poster.
              </div>
            ) : (
              <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1.5">
                {selectedGames.map((game, idx) => {
                  const isCenter = game.id === centerGameId;
                  const isHidden = Boolean(game.hideThumbnail);
                  return (
                    <div
                      key={game.id}
                      className={`w-28 sm:w-32 shrink-0 flex flex-col rounded-xl border p-2 transition-colors ${
                        isCenter
                          ? 'bg-[#F70063]/10 border-[#F70063]/50'
                          : isHidden
                            ? 'bg-neutral-950/40 border-neutral-800/60'
                            : 'bg-neutral-950/70 border-neutral-800/80'
                      }`}
                    >
                      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-neutral-800 mb-2">
                        {game.thumbnail ? (
                          <img
                            src={game.thumbnail}
                            alt={game.name}
                            className={`w-full h-full object-cover transition-opacity ${
                              isHidden ? 'opacity-25 grayscale' : ''
                            }`}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-500">
                            No img
                          </div>
                        )}
                        {isCenter && (
                          <span className="absolute left-1.5 bottom-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide bg-[#F70063] text-white shadow">
                            Center
                          </span>
                        )}
                        {isHidden && (
                          <span className="absolute left-1.5 bottom-1.5 px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide bg-neutral-900/90 text-neutral-300 border border-neutral-700">
                            List only
                          </span>
                        )}
                        <button
                          type="button"
                          title={isHidden ? 'Show thumbnail on poster' : 'Hide thumbnail (name in list only)'}
                          onClick={() => toggleHideThumbnail(game.id)}
                          className={`absolute left-1 top-1 p-1 rounded-md transition-colors cursor-pointer ${
                            isHidden
                              ? 'bg-[#F70063] text-white hover:bg-[#d90057]'
                              : 'bg-black/70 text-neutral-200 hover:text-white hover:bg-black'
                          }`}
                        >
                          {isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </button>
                        <button
                          type="button"
                          title="Remove"
                          onClick={() => removeGame(game.id)}
                          className="absolute right-1 top-1 p-1 rounded-md bg-black/70 text-neutral-300 hover:text-red-400 hover:bg-black transition-colors cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-[11px] font-medium text-white line-clamp-1 mb-1.5">
                        {game.name}
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-0.5 pt-1 border-t border-neutral-800/70">
                        <button
                          type="button"
                          title="Move left"
                          disabled={idx === 0}
                          onClick={() => moveGame(idx, -1)}
                          className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 disabled:opacity-30 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        {!isCenter && !isHidden && visibleShowcaseIds.length > 2 ? (
                          <button
                            type="button"
                            title="Move to center"
                            onClick={() => makeCenterGame(idx)}
                            className="p-1 rounded-md text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors cursor-pointer"
                          >
                            <Star className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <span className="w-5" />
                        )}
                        <button
                          type="button"
                          title="Move right"
                          disabled={idx === selectedGames.length - 1}
                          onClick={() => moveGame(idx, 1)}
                          className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 disabled:opacity-30 transition-colors cursor-pointer"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-1 border-t border-neutral-800/80">
              <label className="inline-flex items-center gap-2 text-xs text-neutral-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={squareBoxArt}
                  onChange={(e) => setSquareBoxArt(e.target.checked)}
                  className="rounded accent-[#F70063]"
                />
                <span>Square box art</span>
              </label>
            </div>
          </section>

          {/* Game Library Picker */}
          <section className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-white">Select Games</h2>
                <span className="text-xs text-neutral-500">
                  {isFiltered
                    ? `Showing ${filteredLibrary.length} of ${GAMES.length}`
                    : `${GAMES.length} in library`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCustomGameForm((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#F70063] hover:text-pink-400 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Custom Game</span>
              </button>
            </div>

            {showCustomGameForm && (
              <form
                onSubmit={handleAddCustomGame}
                className="rounded-xl bg-neutral-950 border border-neutral-800 p-3 space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customGameName}
                    onChange={(e) => setCustomGameName(e.target.value)}
                    placeholder="Game name (e.g. Keep Talking and Nobody Explodes)"
                    className="flex-1 rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:border-[#F70063] focus:outline-none"
                  />
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs text-neutral-200 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{customGameThumb ? 'Image Ready' : 'Cover Image'}</span>
                    <input
                      ref={customImgInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCustomGameImage}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={!customGameName.trim()}
                    className="px-3 py-1.5 rounded-lg bg-[#F70063] hover:bg-[#d90057] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer shrink-0"
                  >
                    Add
                  </button>
                </div>
              </form>
            )}

            {/* Search & Full Website Filters */}
            <div className="space-y-2.5">
              {/* Row 1: Search + Availability */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search game by name..."
                    className="w-full rounded-xl bg-neutral-950 border border-neutral-800 focus:border-[#F70063] focus:outline-none pl-9 pr-8 py-2 text-xs sm:text-sm text-white placeholder-neutral-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-200 cursor-pointer"
                      title="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Availability segmented control */}
                <div className="inline-flex rounded-xl bg-neutral-950 p-0.5 border border-neutral-800 shrink-0 self-start sm:self-auto">
                  {(
                    [
                      { id: 'all', label: 'Anywhere' },
                      { id: 'parag', label: 'Meetups only' },
                      { id: 'dharitri', label: 'Play at Cafe' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setOwnerFilter(opt.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        ownerFilter === opt.id
                          ? 'bg-white text-neutral-950'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 2: Players, Duration, Complexity, Vibe, Reset */}
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 focus-within:border-[#F70063]">
                  <Users className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span className="text-neutral-500">Players:</span>
                  <select
                    aria-label="Filter by player count"
                    value={playerFilter}
                    onChange={(e) => setPlayerFilter(e.target.value as PlayerCountFilter)}
                    className="bg-neutral-950 font-medium text-white focus:outline-none cursor-pointer"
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

                <label className="inline-flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 focus-within:border-[#F70063]">
                  <Clock className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span className="text-neutral-500">Duration:</span>
                  <select
                    aria-label="Filter by duration"
                    value={durationFilter}
                    onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
                    className="bg-neutral-950 font-medium text-white focus:outline-none cursor-pointer"
                  >
                    <option value="all">Any</option>
                    <option value="short">≤ 30m</option>
                    <option value="medium">30–60m</option>
                    <option value="long">60m+</option>
                  </select>
                </label>

                <label className="inline-flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 focus-within:border-[#F70063]">
                  <Brain className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span className="text-neutral-500">Complexity:</span>
                  <select
                    aria-label="Filter by complexity"
                    value={complexityFilter}
                    onChange={(e) => setComplexityFilter(e.target.value as ComplexityFilter)}
                    className="bg-neutral-950 font-medium text-white focus:outline-none cursor-pointer"
                  >
                    <option value="all">Any</option>
                    <option value="Easy">Easy</option>
                    <option value="Light-Medium">Light-Medium</option>
                    <option value="Medium-Heavy">Medium-Heavy</option>
                    <option value="Heavy">Heavy</option>
                  </select>
                </label>

                <label className="inline-flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 focus-within:border-[#F70063]">
                  <Sparkles className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span className="text-neutral-500">Vibe:</span>
                  <select
                    aria-label="Filter by vibe"
                    value={vibeFilter}
                    onChange={(e) => setVibeFilter(e.target.value as VibeFilter)}
                    className="bg-neutral-950 font-medium text-white focus:outline-none cursor-pointer"
                  >
                    <option value="all">Any</option>
                    <option value="Party">Party</option>
                    <option value="Family">Family</option>
                    <option value="Strategy">Strategy</option>
                    <option value="Co-op">Co-op</option>
                    <option value="Bluffing">Bluffing</option>
                  </select>
                </label>

                {isFiltered && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Games Grid */}
            {filteredLibrary.length === 0 ? (
              <div className="rounded-xl border border-dashed border-neutral-800 py-8 text-center space-y-2">
                <p className="text-xs text-neutral-500">No games found matching your filters.</p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-medium text-white cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {filteredLibrary.map((game) => {
                  const isSelected = selectedIds.has(game.id);
                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => toggleLibraryGame(game)}
                      className={`group flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#F70063]/15 border-[#F70063] ring-1 ring-[#F70063]/40'
                          : 'bg-neutral-950/70 border-neutral-800/80 hover:border-neutral-600'
                      }`}
                    >
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-neutral-800 shrink-0">
                        {game.thumbnail ? (
                          <img
                            src={game.thumbnail}
                            alt={game.name}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-500">
                            —
                          </div>
                        )}
                        {isSelected && (
                          <div className="absolute inset-0 bg-[#F70063]/70 flex items-center justify-center">
                            <Check className="w-5 h-5 text-white stroke-[3]" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-neutral-100 line-clamp-2 leading-snug">
                          {game.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right Live Preview (Desktop) */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20 space-y-3">
          <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-3 sm:p-4 space-y-3">
            <div className="flex justify-center">
              <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-[#0A0A0A] max-w-full">
                <canvas
                  ref={canvasRef}
                  width={activePreset.width}
                  height={activePreset.height}
                  className="max-h-[72vh] w-auto max-w-full h-auto block mx-auto"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCopyImage}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={handleShareImage}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                {shared ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
                <span>{shared ? 'Shared!' : 'Share'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#F70063] hover:bg-[#d90057] text-white transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>{isExporting ? 'Saving…' : 'Download'}</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Preview Bottom Sheet */}
      {mobilePreviewOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs"
          onClick={() => setMobilePreviewOpen(false)}
        >
          <div
            className="mobile-bottom-sheet w-full max-w-lg rounded-t-3xl bg-neutral-900 border-t border-neutral-800 p-4 pb-6 space-y-3.5 max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="w-8" />
              <div className="w-10 h-1 rounded-full bg-neutral-700" />
              <button
                type="button"
                onClick={() => setMobilePreviewOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center">
              <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-[#0A0A0A] max-w-full">
                <canvas
                  ref={mobileCanvasRef}
                  width={activePreset.width}
                  height={activePreset.height}
                  className="max-h-[68vh] w-auto max-w-full h-auto block mx-auto"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyImage}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={handleShareImage}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                {shared ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
                <span>{shared ? 'Shared!' : 'Share'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#F70063] hover:bg-[#d90057] text-white transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>{isExporting ? 'Saving…' : 'Download'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
