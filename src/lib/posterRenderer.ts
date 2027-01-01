export interface PosterGameItem {
  id: string;
  name: string;
  thumbnail?: string;
  hideThumbnail?: boolean;
}

export type PosterVariant = 'showcase' | 'logistics';

export type AspectRatioId =
  | 'ig-portrait'
  | 'original'
  | 'story'
  | 'whatsapp-portrait'
  | 'ig-square';

export interface AspectRatioPreset {
  id: AspectRatioId;
  label: string;
  shortLabel: string;
  ratioText: string;
  width: number;
  height: number;
  description: string;
}

export const ASPECT_RATIO_PRESETS: AspectRatioPreset[] = [
  {
    id: 'ig-portrait',
    label: 'Instagram Portrait',
    shortLabel: 'IG Post',
    ratioText: '4:5',
    width: 1080,
    height: 1350,
    description: 'Best for Instagram feed posts',
  },
  {
    id: 'whatsapp-portrait',
    label: 'WhatsApp Share',
    shortLabel: 'WhatsApp',
    ratioText: '3:4',
    width: 1080,
    height: 1440,
    description: 'Clean portrait preview in WhatsApp chats',
  },
  {
    id: 'story',
    label: 'Story / Status',
    shortLabel: 'Story / Status',
    ratioText: '9:16',
    width: 1080,
    height: 1920,
    description: 'Full-screen for IG Stories & WhatsApp Status',
  },
  {
    id: 'ig-square',
    label: 'Square',
    shortLabel: 'Square',
    ratioText: '1:1',
    width: 1080,
    height: 1080,
    description: 'Compact square for feeds & group icons',
  },
  {
    id: 'original',
    label: 'Original Poster',
    shortLabel: 'Original',
    ratioText: '1575×2000',
    width: 1575,
    height: 2000,
    description: 'Exact dimensions of your original poster',
  },
];

export function getAspectPreset(id: AspectRatioId): AspectRatioPreset {
  return ASPECT_RATIO_PRESETS.find((p) => p.id === id) ?? ASPECT_RATIO_PRESETS[0];
}

export interface PosterLogistics {
  when: string;
  where: string;
  registrationUrl: string;
  qrLabel?: string;
}

export interface PosterConfig {
  variant: PosterVariant;
  aspectRatio: AspectRatioId;
  title: string;
  description: string;
  games: PosterGameItem[];
  accentColor: string;
  titleFont: string;
  showLogo: boolean;
  titleTilt: boolean;
  noCropBoxes: boolean;
  logistics?: PosterLogistics;
  qrCanvas?: HTMLCanvasElement | null;
}

// Exact Resa Games logo SVG paths from src/components/ResaLogo.tsx (viewBox 0 0 281 367)
const RESA_LOGO_PATHS = [
  'M111.829 264.504C130.278 264.504 145.234 279.441 145.234 297.867C145.234 316.294 130.278 331.231 111.829 331.231C93.3791 331.231 78.4229 316.294 78.4229 297.867C78.4229 279.441 93.3791 264.504 111.829 264.504ZM111.829 280.204C102.061 280.204 94.1432 288.112 94.1432 297.867C94.1432 307.622 102.061 315.531 111.829 315.531C121.596 315.53 129.514 307.622 129.514 297.867C129.514 288.112 121.596 280.204 111.829 280.204Z',
  'M124.135 134.88C125.056 134.309 126.268 134.591 126.841 135.511L142.264 160.277C142.837 161.197 144.048 161.478 144.969 160.906L169.763 145.504C170.684 144.932 171.895 145.215 172.468 146.135L179.603 157.59C180.176 158.51 179.893 159.72 178.972 160.292L154.178 175.694C153.257 176.266 152.974 177.476 153.547 178.396L168.968 203.16C169.541 204.08 169.258 205.29 168.337 205.863L156.867 212.986C155.946 213.558 154.734 213.276 154.161 212.356L138.738 187.594C138.165 186.674 136.954 186.391 136.033 186.963L111.239 202.367C110.318 202.939 109.105 202.657 108.532 201.736L101.399 190.283C100.826 189.362 101.109 188.151 102.03 187.578L126.823 172.177C127.745 171.604 128.028 170.393 127.455 169.473L112.032 144.709C111.459 143.788 111.742 142.577 112.663 142.004L124.135 134.88Z',
  'M241.699 0C263.404 2.02304e-06 281 17.5734 281 39.2513L281 327.749C281 349.427 263.404 367 241.699 367L39.3007 367C17.5955 367 0 349.427 0 327.749L0 39.2513C4.11473e-06 17.5734 17.5955 0 39.3007 0L241.699 0ZM39.3007 19.6257C28.4481 19.6257 19.6504 28.4124 19.6503 39.2513L19.6503 68.7703L77.8069 82.309C79.9206 82.801 81.2353 84.9108 80.743 87.0218L77.6208 100.401C77.1282 102.512 75.0156 103.825 72.902 103.334L19.6503 90.9374L19.6503 200.262L173.593 236.096C175.706 236.589 177.019 238.698 176.527 240.809L173.405 254.189C172.912 256.3 170.8 257.613 168.686 257.121L19.6503 222.427L19.6503 327.749C19.6504 333.187 21.8657 338.108 25.4437 341.663L49.7476 237.522C50.2402 235.411 52.3528 234.098 54.4664 234.59L67.8628 237.708C69.9766 238.2 71.2915 240.312 70.7988 242.423L46.305 347.374H155.856C155.834 347.006 155.864 346.628 155.952 346.251L203.648 141.872C204.141 139.761 206.253 138.448 208.367 138.94L221.763 142.058C223.877 142.55 225.19 144.66 224.697 146.771L177.884 347.374H241.699C252.552 347.374 261.35 338.588 261.35 327.749V278.692L205.143 265.608C203.029 265.115 201.716 263.006 202.209 260.895L205.331 247.515C205.824 245.404 207.936 244.091 210.05 244.583L261.35 256.525L261.35 147.2L109.374 111.824C107.261 111.332 105.948 109.222 106.44 107.111L109.562 93.7317C110.055 91.6207 112.167 90.3077 114.281 90.7994L261.35 125.033V39.2513C261.35 32.8167 258.249 27.105 253.459 23.5259L233.223 110.243C232.73 112.354 230.616 113.667 228.502 113.175L215.106 110.057C212.993 109.565 211.679 107.453 212.172 105.342L232.175 19.6257L122.792 19.6257L79.2846 206.062C78.7916 208.173 76.6775 209.484 74.5639 208.992L61.1694 205.874C59.0556 205.382 57.7408 203.272 58.2333 201.161L100.597 19.6257L39.3007 19.6257Z',
];

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (imageCache.has(src)) {
    return imageCache.get(src)!;
  }
  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, promise);
  return promise;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawCalendarIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save();
  const s = size / 24;
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(new Path2D('M8 2v4M16 2v4'));
  ctx.stroke(new Path2D('M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z'));
  ctx.stroke(new Path2D('M3 10h18'));
  ctx.restore();
}

function drawMapPinIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save();
  const s = size / 24;
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(
    new Path2D(
      'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'
    )
  );
  ctx.beginPath();
  ctx.arc(12, 10, 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      lines.push('');
      continue;
    }
    const words = paragraph.trim().split(/\s+/);
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
      const testLine = `${currentLine} ${words[i]}`;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }

  return lines;
}

function buildBalancedGameFooterLines(
  ctx: CanvasRenderingContext2D,
  gameNames: string[],
  maxWidth: number
): string[] {
  if (gameNames.length === 0) return [];
  const sep = '  •  ';
  const fullLine = gameNames.join(sep);
  if (ctx.measureText(fullLine).width <= maxWidth) {
    return [fullLine];
  }

  let bestSplit = -1;
  let bestDiff = Infinity;
  for (let i = 1; i < gameNames.length; i++) {
    const line1 = gameNames.slice(0, i).join(sep);
    const line2 = gameNames.slice(i).join(sep);
    const w1 = ctx.measureText(line1).width;
    const w2 = ctx.measureText(line2).width;
    if (w1 <= maxWidth && w2 <= maxWidth) {
      const diff = Math.abs(w1 - w2);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestSplit = i;
      }
    }
  }

  if (bestSplit !== -1) {
    return [
      gameNames.slice(0, bestSplit).join(sep),
      gameNames.slice(bestSplit).join(sep),
    ];
  }

  const lines: string[] = [];
  let current = gameNames[0];
  for (let i = 1; i < gameNames.length; i++) {
    const candidate = `${current}${sep}${gameNames[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = gameNames[i];
    }
  }
  lines.push(current);
  return lines;
}

interface BoxPlacement {
  index: number;
  game: PosterGameItem;
  img: HTMLImageElement | null;
  x: number;
  y: number;
  w: number;
  h: number;
  distance: number;
}

function computeBoxPlacements(
  games: PosterGameItem[],
  images: (HTMLImageElement | null)[],
  width: number,
  floorY: number,
  sizeScale: number,
  noCropBoxes: boolean
): BoxPlacement[] {
  const n = games.length;
  if (n === 0) return [];

  const s = width / 1080;
  const centerIdx = (n - 1) / 2;

  const baseRaw =
    n <= 2
      ? 294
      : n === 3
        ? 284
        : n === 4
          ? 270
          : n === 5
            ? 262
            : n === 6
              ? 254
              : 248;

  const baseSize = baseRaw * s * sizeScale;

  const xStepRaw =
    n === 1
      ? 0
      : n === 2
        ? 214
        : n === 3
          ? 214
          : n === 4
            ? 192
            : n === 5
              ? 176
              : n === 6
                ? 158
                : n === 7
                  ? 152
                  : Math.max(92, 950 / (n - 1));

  const xStep = xStepRaw * s * Math.min(1, sizeScale + 0.06);
  const yStep = (n >= 6 ? 28 : 24) * s * sizeScale;

  const placements: BoxPlacement[] = games.map((game, i) => {
    const offset = i - centerIdx;
    const distance = Math.abs(offset);
    const scale = Math.max(0.84, 1 - distance * 0.042);
    const targetSize = baseSize * scale;
    const img = images[i];

    let w = Math.round(targetSize);
    let h = Math.round(targetSize);

    if (noCropBoxes && img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const ratio = img.naturalWidth / img.naturalHeight;
      if (ratio >= 1) {
        const maxW = targetSize * 1.16;
        w = Math.round(Math.min(maxW, targetSize * Math.sqrt(ratio)));
        h = Math.round(w / ratio);
      } else {
        h = Math.round(targetSize * 1.02);
        w = Math.round(h * ratio);
      }
    }

    const centerX = width / 2 + offset * xStep;
    const bottomY = floorY - distance * yStep;
    const x = Math.round(centerX - w / 2);
    const y = Math.round(bottomY - h);

    return {
      index: i,
      game,
      img,
      x,
      y,
      w,
      h,
      distance,
    };
  });

  // Sort outside-in so center box draws last (frontmost)
  placements.sort((a, b) => b.distance - a.distance);
  return placements;
}

function drawGameBox(
  ctx: CanvasRenderingContext2D,
  box: BoxPlacement,
  withShadow: boolean,
  scaleFactor: number,
  noCropBoxes: boolean
) {
  const radius = Math.round(Math.min(box.w, box.h) * 0.062);

  ctx.save();
  if (withShadow) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = Math.round(20 * scaleFactor);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.round(8 * scaleFactor);
    drawRoundedRectPath(ctx, box.x, box.y, box.w, box.h, radius);
    ctx.fillStyle = '#141414';
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  drawRoundedRectPath(ctx, box.x, box.y, box.w, box.h, radius);
  ctx.clip();

  if (box.img) {
    if (noCropBoxes) {
      ctx.drawImage(box.img, box.x, box.y, box.w, box.h);
    } else {
      drawCoverImage(ctx, box.img, box.x, box.y, box.w, box.h);
    }
  } else {
    const grad = ctx.createLinearGradient(box.x, box.y, box.x + box.w, box.y + box.h);
    grad.addColorStop(0, '#262626');
    grad.addColorStop(1, '#141414');
    ctx.fillStyle = grad;
    ctx.fillRect(box.x, box.y, box.w, box.h);

    ctx.fillStyle = '#E5E5E5';
    const fallbackFont = Math.round(22 * scaleFactor);
    ctx.font = `700 ${fallbackFont}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = wrapText(ctx, box.game.name, box.w - Math.round(30 * scaleFactor));
    const lh = Math.round(28 * scaleFactor);
    const startY = box.y + box.h / 2 - ((lines.length - 1) * lh) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, box.x + box.w / 2, startY + idx * lh);
    });
  }

  drawRoundedRectPath(ctx, box.x, box.y, box.w, box.h, radius);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = Math.max(1.2, 1.5 * scaleFactor);
  ctx.stroke();

  ctx.restore();
}

export async function renderPoster(
  canvas: HTMLCanvasElement,
  config: PosterConfig
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await document.fonts.load(`120px "${config.titleFont}"`);
      await document.fonts.ready;
    } catch {
      // Ignore font loading errors
    }
  }

  const preset = getAspectPreset(config.aspectRatio);
  const W = preset.width;
  const H = preset.height;
  const s = W / 1080; // Horizontal scale relative to 1080px base
  const aspect = H / W; // 1.0 (square), 1.25 (4:5), 1.27 (original), 1.33 (3:4), 1.78 (9:16)
  const isSquare = aspect <= 1.05;
  const isMediumTall = aspect >= 1.3 && aspect < 1.6; // 3:4 WhatsApp
  const isTall = aspect >= 1.6; // 9:16 Story / Status
  const isLogistics = config.variant === 'logistics';

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Background
  ctx.fillStyle = '#0A0A0A';
  ctx.fillRect(0, 0, W, H);

  const bgGrad = ctx.createRadialGradient(
    W * 0.5,
    H * (isLogistics ? 0.64 : 0.72),
    60 * s,
    W * 0.5,
    H * (isLogistics ? 0.64 : 0.72),
    680 * s
  );
  bgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.032)');
  bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // 2. Top-Right Resa Logo
  if (config.showLogo) {
    ctx.save();
    const logoWidth = (isSquare ? 38 : isTall ? 56 : 44) * s;
    const logoScale = logoWidth / 281;
    const logoX = W - logoWidth - (isTall ? 44 : 36) * s;
    const logoY = (isTall ? 72 : isSquare ? 28 : 40) * s;
    ctx.translate(logoX, logoY);
    ctx.scale(logoScale, logoScale);
    ctx.fillStyle = config.accentColor;
    for (const d of RESA_LOGO_PATHS) {
      const path = new Path2D(d);
      ctx.fill(path, 'evenodd');
    }
    ctx.restore();
  }

  // 3. Title
  const marginX = Math.round((isLogistics ? 92 : 114) * s);
  const contentMaxWidth = W - marginX * 2;
  const titleText = config.title.trim() || 'working\ntogether';

  const maxTitleSize = isLogistics
    ? (isSquare ? 78 : isTall ? 136 : isMediumTall ? 112 : 106) * s
    : (isSquare ? 102 : isTall ? 156 : isMediumTall ? 144 : 138) * s;
  const minTitleSize = Math.round(52 * s);

  let titleFontSize = Math.round(maxTitleSize);
  const buildTitleFont = (size: number) =>
    `400 ${size}px "${config.titleFont}", "Super Toast", "Lilita One", "Plus Jakarta Sans", sans-serif`;

  ctx.font = buildTitleFont(titleFontSize);
  let titleLines = wrapText(ctx, titleText, contentMaxWidth);

  while (titleFontSize > minTitleSize) {
    ctx.font = buildTitleFont(titleFontSize);
    titleLines = wrapText(ctx, titleText, contentMaxWidth);
    const widest = Math.max(...titleLines.map((l) => ctx.measureText(l).width), 0);
    if (titleLines.length <= 3 && widest <= contentMaxWidth) {
      break;
    }
    titleFontSize -= Math.round(6 * s);
  }

  const titleLineHeight = Math.round(titleFontSize * 1.07);
  const titleStartY = isLogistics
    ? Math.round(
        (isSquare
          ? 74
          : isTall
            ? 255
            : isMediumTall
              ? 132
              : titleLines.length >= 3
                ? 96
                : 114) * s
      )
    : Math.round(
        (isSquare
          ? 122
          : isTall
            ? 315
            : isMediumTall
              ? 245
              : titleLines.length >= 3
                ? 172
                : 215) * s
      );

  ctx.save();
  ctx.fillStyle = config.accentColor;
  ctx.font = buildTitleFont(titleFontSize);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  if (config.titleTilt) {
    ctx.translate(marginX, titleStartY);
    ctx.rotate((-1.6 * Math.PI) / 180);
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, 0, idx * titleLineHeight);
    });
  } else {
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, marginX, titleStartY + idx * titleLineHeight);
    });
  }
  ctx.restore();

  const titleBottomY = titleStartY + titleLines.length * titleLineHeight;

  // 4. Description
  const descText = config.description.trim();
  let contentCursorY = titleBottomY;

  if (descText) {
    const descGap = Math.round(
      (isLogistics
        ? isSquare
          ? 18
          : isTall
            ? 44
            : 30
        : isSquare
          ? 36
          : isTall
            ? 64
            : 54) * s
    );
    const descStartY = titleBottomY + descGap;
    const descFontSize = Math.round(
      (isLogistics
        ? isSquare
          ? 20
          : isTall
            ? 31
            : isMediumTall
              ? 26
              : 25
        : isSquare
          ? 28
          : isTall
            ? 34
            : isMediumTall
              ? 31
              : 30) * s
    );
    const descLineHeight = Math.round(descFontSize * 1.5);

    ctx.save();
    ctx.fillStyle = '#F2F2F2';
    ctx.font = `400 ${descFontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const descLines = wrapText(ctx, descText, contentMaxWidth);
    const maxDescLines = isLogistics ? (isSquare ? 3 : isTall ? 5 : 4) : isSquare ? 4 : 5;
    const visibleDescLines = descLines.slice(0, maxDescLines);
    visibleDescLines.forEach((line, idx) => {
      ctx.fillText(line, marginX, descStartY + idx * descLineHeight);
    });
    ctx.restore();

    contentCursorY = descStartY + visibleDescLines.length * descLineHeight;
  }

  // 5. Logistics: When & Where (left) + Register QR Code (right) ABOVE the game showcase
  const logistics = config.logistics;
  const hasQr = Boolean(isLogistics && logistics?.registrationUrl?.trim() && config.qrCanvas);

  if (isLogistics) {
    const whenText = logistics?.when?.trim() || 'Sat, 2 Jun 3pm onwards';
    const whereText = logistics?.where?.trim() || '';

    const dividerY = contentCursorY + Math.round((isSquare ? 16 : isTall ? 56 : isMediumTall ? 36 : 28) * s);

    // Subtle hairline above logistics row
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = Math.max(1, 1.5 * s);
    ctx.beginPath();
    ctx.moveTo(marginX, dividerY);
    ctx.lineTo(W - marginX, dividerY);
    ctx.stroke();
    ctx.restore();

    const rowTopY = dividerY + Math.round((isSquare ? 14 : isTall ? 38 : isMediumTall ? 28 : 22) * s);

    // Branded QR card with bigger QR + vertical pink "REGISTER" tag on the right
    const qrBodySize = hasQr
      ? Math.round((isSquare ? 156 : isTall ? 256 : isMediumTall ? 214 : 204) * s)
      : 0;
    const qrTagW = hasQr ? Math.round(qrBodySize * 0.22) : 0;
    const qrTotalW = hasQr ? qrBodySize + qrTagW : 0;
    const qrTotalH = qrBodySize;
    const qrX = W - marginX - qrTotalW;
    const qrY = rowTopY;

    const leftMaxWidth = hasQr
      ? contentMaxWidth - qrTotalW - Math.round(28 * s)
      : contentMaxWidth;

    const whenFontSize = Math.round((isSquare ? 31 : isTall ? 48 : isMediumTall ? 42 : 40) * s);
    const whenIconSize = Math.round((isSquare ? 27 : isTall ? 40 : isMediumTall ? 35 : 33) * s);
    const whereFontSize = Math.round((isSquare ? 22 : isTall ? 31 : isMediumTall ? 27 : 26) * s);
    const whereIconSize = Math.round((isSquare ? 21 : isTall ? 30 : isMediumTall ? 26 : 25) * s);
    const iconGap = Math.round(14 * s);

    // Measure left column height so we can vertically center it alongside the QR card
    ctx.save();
    ctx.font = `700 ${whenFontSize}px "Plus Jakarta Sans", sans-serif`;
    const whenLines = wrapText(ctx, whenText, leftMaxWidth - whenIconSize - iconGap).slice(0, 2);
    const whenLH = Math.round(whenFontSize * 1.24);

    let whereLines: string[] = [];
    const whereLH = Math.round(whereFontSize * 1.3);
    const betweenGap = Math.round((isSquare ? 10 : isTall ? 18 : 13) * s);
    if (whereText) {
      ctx.font = `500 ${whereFontSize}px "Plus Jakarta Sans", sans-serif`;
      whereLines = wrapText(ctx, whereText, leftMaxWidth - whenIconSize - iconGap).slice(0, 2);
    }

    const leftContentH =
      whenLines.length * whenLH +
      (whereLines.length > 0 ? betweenGap + whereLines.length * whereLH : 0);

    const leftStartY =
      hasQr && qrTotalH > leftContentH
        ? rowTopY + Math.round((qrTotalH - leftContentH) / 2)
        : rowTopY;

    // Draw When row
    drawCalendarIcon(
      ctx,
      marginX,
      leftStartY + Math.round((whenFontSize - whenIconSize) * 0.5) + Math.round(2 * s),
      whenIconSize,
      config.accentColor
    );

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${whenFontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    whenLines.forEach((line, idx) => {
      ctx.fillText(line, marginX + whenIconSize + iconGap, leftStartY + idx * whenLH);
    });

    // Draw Where row
    if (whereLines.length > 0) {
      const whereY = leftStartY + whenLines.length * whenLH + betweenGap;
      drawMapPinIcon(
        ctx,
        marginX + Math.round((whenIconSize - whereIconSize) / 2),
        whereY + Math.round(2 * s),
        whereIconSize,
        config.accentColor
      );

      ctx.fillStyle = '#E5E5E5';
      ctx.font = `500 ${whereFontSize}px "Plus Jakarta Sans", sans-serif`;
      whereLines.forEach((line, idx) => {
        ctx.fillText(line, marginX + whenIconSize + iconGap, whereY + idx * whereLH);
      });
    }
    ctx.restore();

    // Draw right-aligned Register QR card (QR left, vertical REGISTER tag on right)
    if (hasQr && config.qrCanvas) {
      const cardRadius = Math.round(14 * s);

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = Math.round(20 * s);
      ctx.shadowOffsetY = Math.round(8 * s);
      drawRoundedRectPath(ctx, qrX, qrY, qrTotalW, qrTotalH, cardRadius);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();

      ctx.save();
      drawRoundedRectPath(ctx, qrX, qrY, qrTotalW, qrTotalH, cardRadius);
      ctx.clip();

      // Crisp QR code in white body (left side)
      const pad = Math.round(qrBodySize * 0.075);
      ctx.drawImage(
        config.qrCanvas,
        qrX + pad,
        qrY + pad,
        qrBodySize - pad * 2,
        qrBodySize - pad * 2
      );

      // Vertical accent tag on the right side
      const tagX = qrX + qrBodySize;
      ctx.fillStyle = config.accentColor;
      ctx.fillRect(tagX, qrY, qrTagW, qrTotalH);

      ctx.save();
      ctx.translate(tagX + qrTagW / 2, qrY + qrTotalH / 2);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${Math.round(qrTagW * 0.54)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((logistics?.qrLabel || 'REGISTER').toUpperCase(), 0, Math.round(1 * s));
      ctx.restore();

      ctx.restore();
    }

    contentCursorY = Math.max(leftStartY + leftContentH, qrY + qrTotalH);
  }

  // 6. Game Boxes & Glossy Floor Reflection (only games with thumbnail shown)
  const showcaseGames = config.games.filter((g) => !g.hideThumbnail);
  const images = await Promise.all(
    showcaseGames.map((g) => (g.thumbnail ? loadImage(g.thumbnail) : Promise.resolve(null)))
  );

  // Reserve bottom space for glossy reflection + centered game names footer
  const bottomFooterReserve = Math.round(
    (isSquare ? 112 : isTall ? (isLogistics ? 300 : 340) : isMediumTall ? 185 : 162) * s
  );

  const floorY = H - bottomFooterReserve;
  const minClearance = Math.round((isSquare ? 34 : isTall ? 64 : 44) * s);
  const availableShowcaseHeight = Math.max(120 * s, floorY - contentCursorY - minClearance);
  const desiredBoxSize = (isLogistics ? 238 : 262) * s;
  let boxScale = Math.max(
    0.58,
    Math.min(isTall ? 1.15 : isMediumTall ? 1.05 : 1.02, (availableShowcaseHeight * 0.88) / desiredBoxSize)
  );

  let placements = computeBoxPlacements(
    showcaseGames,
    images,
    W,
    floorY,
    boxScale,
    config.noCropBoxes
  );

  // Guarantee zero collision between tallest outer box and the logistics/description above
  if (placements.length > 0) {
    const minBoxTop = Math.min(...placements.map((p) => p.y));
    const requiredTop = contentCursorY + minClearance;
    if (minBoxTop < requiredTop) {
      const currentSpan = floorY - minBoxTop;
      const allowedSpan = Math.max(110 * s, floorY - requiredTop);
      boxScale = Math.max(0.54, boxScale * (allowedSpan / currentSpan));
      placements = computeBoxPlacements(
        showcaseGames,
        images,
        W,
        floorY,
        boxScale,
        config.noCropBoxes
      );
    }
  }

  if (placements.length > 0) {
    // Pass 1: Draw flipped boxes UNBLURRED onto rawReflCanvas (so drawGameBox's clip never crops the blur)
    const rawReflCanvas = document.createElement('canvas');
    rawReflCanvas.width = W;
    rawReflCanvas.height = H;
    const rawCtx = rawReflCanvas.getContext('2d');

    // Pass 2: Blur the entire rawReflCanvas freely onto reflCanvas with zero clipping
    const reflCanvas = document.createElement('canvas');
    reflCanvas.width = W;
    reflCanvas.height = H;
    const rCtx = reflCanvas.getContext('2d');

    if (rawCtx && rCtx) {
      const blurPx = Math.round(38 * s);
      const minBoxBottom = Math.min(...placements.map((p) => p.y + p.h));
      const reflDepth = Math.round((isTall ? 340 : isSquare ? 185 : 260) * s);

      for (const box of placements) {
        const boxBottom = box.y + box.h;
        rawCtx.save();
        rawCtx.translate(box.x + box.w / 2, boxBottom);
        rawCtx.scale(1.04, -0.78);
        drawGameBox(
          rawCtx,
          { ...box, x: -box.w / 2, y: -box.h },
          false,
          s * boxScale,
          config.noCropBoxes
        );
        rawCtx.restore();
      }

      rCtx.save();
      rCtx.filter = `blur(${blurPx}px)`;
      rCtx.drawImage(rawReflCanvas, 0, 0);
      rCtx.restore();

      // Smooth vertical fade: no glow leaking above boxes, velvety melt down into black
      rCtx.save();
      rCtx.globalCompositeOperation = 'destination-in';
      const fadeStart = Math.max(0, minBoxBottom - Math.round(50 * s));
      const fadeEnd = Math.min(H, floorY + reflDepth);
      const fadeGrad = rCtx.createLinearGradient(0, fadeStart, 0, fadeEnd);
      fadeGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      fadeGrad.addColorStop(0.18, 'rgba(255, 255, 255, 0.56)');
      fadeGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.34)');
      fadeGrad.addColorStop(0.76, 'rgba(255, 255, 255, 0.10)');
      fadeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      rCtx.fillStyle = fadeGrad;
      rCtx.fillRect(0, 0, W, H);
      rCtx.restore();

      ctx.drawImage(reflCanvas, 0, 0);
    }

    for (const box of placements) {
      drawGameBox(ctx, box, true, s * boxScale, config.noCropBoxes);
    }
  } else {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = Math.max(1.5, 2 * s);
    ctx.setLineDash([10 * s, 10 * s]);
    const emptyH = Math.min(240 * s, availableShowcaseHeight * 0.8);
    const emptyY = floorY - emptyH;
    drawRoundedRectPath(ctx, 130 * s, emptyY, W - 260 * s, emptyH, 22 * s);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.font = `500 ${Math.round(24 * s)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Select games on the left to build the showcase', W / 2, emptyY + emptyH / 2);
    ctx.restore();
  }

  // 7. Bottom Game Names List
  if (config.games.length > 0) {
    ctx.save();
    const footerFontSize = Math.round((isSquare ? 20 : isTall ? 27 : 24) * s);
    ctx.fillStyle = '#EFEFEF';
    ctx.font = `500 ${footerFontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const footerLines = buildBalancedGameFooterLines(
      ctx,
      config.games.map((g) => g.name),
      W - Math.round(110 * s)
    );

    const linesToDraw = footerLines.slice(0, 3);
    const lh = Math.round(footerFontSize * 1.5);
    const totalH = (linesToDraw.length - 1) * lh;
    const footerCenterY = H - Math.round(
      (isSquare ? 52 : isTall ? 140 : isMediumTall ? 82 : 70) * s
    );
    const startY = footerCenterY - totalH / 2;

    linesToDraw.forEach((line, idx) => {
      ctx.fillText(line, W / 2, startY + idx * lh);
    });
    ctx.restore();
  }
}
