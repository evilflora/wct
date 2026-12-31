/* This file use "Auto-Minify" in "Visual Studio Code" to create it's compressed version on save */

const FONT_STACK = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const NUMBER_FORMAT = new Intl.NumberFormat();
const DEFAULT_FILENAME = "wct_user_progress_share.png";
const REVOKE_URL_DELAY_MS = 10_000;
const MIN_LABEL_WIDTH_PX = 28;
const FOOTER_COLUMN_GAP_PX = 24;
const RANK_TEXT_GAP_PX = 28;
const OPTION_BADGE_GAP_PX = 16;
const OPTION_LINE_HEIGHT_PX = 18;
const OPTION_TABLE_COLUMNS = 3;
const OPTION_TABLE_COL_GAP_PX = 18;
const DRAG_THRESHOLD_PX = 5;
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 5;
const WHEEL_ZOOM_FACTOR = 0.0015;

const LAYOUT = Object.freeze({
  exportScale: 2,
  width: 1760,
  pad: 32,
  sectionGap: 20,
  gridColumns: 8,
  gridGap: 8,
  cellHeight: 62,
  footerHeight: 16,
  card: Object.freeze({
    innerPad: 24,
    radius: 16,
    rankBlockHeight: 52,
    rankToBarGap: 14,
    masteryBarHeight: 12,
    barToDividerGap: 22,
    dividerHeight: 1,
    dividerToGlobalGap: 22,
    globalHeaderHeight: 16,
    globalHeaderToBarGap: 10,
    globalBarHeight: 10,
  }),
});

const CARD_BASE_CONTENT_HEIGHT =
  LAYOUT.card.rankBlockHeight +
  LAYOUT.card.rankToBarGap +
  LAYOUT.card.masteryBarHeight +
  LAYOUT.card.barToDividerGap +
  LAYOUT.card.dividerHeight +
  LAYOUT.card.dividerToGlobalGap +
  LAYOUT.card.globalHeaderHeight +
  LAYOUT.card.globalHeaderToBarGap +
  LAYOUT.card.globalBarHeight;

const THEME_VARS = Object.freeze({
  bg: ["--bg", "#060000"],
  panel: ["--panel", "#0f151b"],
  panelHover: ["--panel-hover", "#161f27"],
  border: ["--border", "#23303a"],
  text: ["--text", "#e6ecf1"],
  itemOwned: ["--item-owned", "#1a140c"],
  itemOwnedHover: ["--item-owned-hover", "#413110"],
  accent: ["--accent-color", "#bea966"],
});

function assertHostApi(wf = globalThis.WF) {
  const isValid =
    wf !== null &&
    typeof wf === "object" &&
    typeof wf.mastery?.getInfo === "function" &&
    typeof wf.storage?.load === "function" &&
    typeof wf.render?.getCategoryStats === "function" &&
    Array.isArray(wf.NAV_GROUPS);

  if (!isValid) {
    throw new Error("WF API unavailable: share.js must run inside the checklist page");
  }
  return wf;
}

function toSafeNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function formatNumber(value) {
  return NUMBER_FORMAT.format(toSafeNumber(value));
}

function withAlpha(hex, alpha) {
  if (typeof hex !== "string" || !HEX_COLOR.test(hex)) return hex;
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function sanitizeFilename(rawFilename) {
  if (typeof rawFilename !== "string") return DEFAULT_FILENAME;
  const base = rawFilename
    .replace(/[\u0000-\u001f\u007f/\\:*?"<>|]/g, "")
    .trim();
  if (!base) return DEFAULT_FILENAME;
  return base.toLowerCase().endsWith(".png") ? base : `${base}.png`;
}

function sanitizeProjectUrl(rawUrl) {
  if (typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
    return trimmed;
  } catch {
    return "";
  }
}

function loadTheme(wf, { usePlayerTheme = false } = {}) {
  const theme = {};
  for (const [key, [cssVar, fallback]] of Object.entries(THEME_VARS)) {
    let color = fallback;
    if (usePlayerTheme) {
      try {
        const candidate = wf.theme?.getColor?.(cssVar);
        if (typeof candidate === "string" && HEX_COLOR.test(candidate)) {
          color = candidate;
        }
      } catch (err) {
        wf.logs?.AddLog?.(`Share: could not read theme color ${cssVar}`, "error", err);
      }
    }
    theme[key] = color;
  }
  return theme;
}

function loadActiveOptionItems(wf) {
  try {
    if (typeof wf?.options?.load !== "function") return [];
    const options = wf.options.load();
    if (!options || typeof options !== "object") return [];

    // Support both object-keyed DATA_FILTER_RULES maps and legacy array rules.
    const rules = wf?.DATA_FILTER_RULES;
    if (!rules || typeof rules !== "object") return [];

    const entries = Array.isArray(rules)
      ? rules.map((rule) => [rule?.name ?? rule?.optionKey, rule])
      : Object.entries(rules);

    return entries
      .filter(([key, rule]) => typeof key === "string" && key.length > 0 && rule && typeof rule === "object")
      .map(([optionKey, rule]) => {
        // Fallback through label, title, and optionKey so missing label fields still render.
        const rawLabel = rule.label ?? rule.title ?? optionKey;
        const label = typeof rawLabel === "string" ? rawLabel.trim() : "";
        return {
          prefix: label ? `${label}: ` : "",
          state: getStateText(options[optionKey]),
        };
      })
      .filter((item) => item.prefix.length > 0);
  } catch (err) {
    wf?.logs?.AddLog?.("Share: could not load WF options", "error", err);
    return [];
  }
}

function getStateText(option) {
  return Boolean(option) ? "Enabled" : "Disabled";
}

function buildOptionTable(activeOptionItems, columns = OPTION_TABLE_COLUMNS) {
  if (!Array.isArray(activeOptionItems) || activeOptionItems.length === 0) {
    return { rows: [], columnCount: 0, rowCount: 0 };
  }

  const safeCols = Math.max(1, Math.floor(columns));
  const rowCount = Math.ceil(activeOptionItems.length / safeCols);
  const rows = [];

  // Fill row-major so each row has up to 3 items and expands columns dynamically if needed.
  for (let rowIdx = 0; rowIdx < rowCount; rowIdx++) {
    const start = rowIdx * safeCols;
    rows.push(activeOptionItems.slice(start, start + safeCols));
  }

  return { rows, columnCount: safeCols, rowCount };
}

function* iterateGroupTypes(group) {
  if (Array.isArray(group?.types)) {
    yield* group.types;
  }
  if (Array.isArray(group?.subgroups)) {
    for (const subgroup of group.subgroups) {
      if (Array.isArray(subgroup?.types)) {
        yield* subgroup.types;
      }
    }
  }
}

function collectStats(wf) {
  const rows = [];
  let totalOwned = 0;
  let totalAll = 0;

  for (const group of wf.NAV_GROUPS) {
    for (const typeObj of iterateGroupTypes(group)) {
      const category = typeObj?.name ?? typeObj;
      if (typeof category !== "string" && typeof category !== "number") continue;

      const stats = wf.render.getCategoryStats(category);
      const total = toSafeNumber(stats?.total);
      if (total <= 0) continue;

      const owned = Math.max(0, toSafeNumber(stats?.owned));
      const rawPercent = Number(stats?.percent);
      const percent = Number.isFinite(rawPercent)
        ? rawPercent
        : Math.round((owned / total) * 100);

      rows.push({
        label: String(typeObj?.label ?? category),
        owned,
        total,
        percent,
      });

      totalOwned += owned;
      totalAll += total;
    }
  }

  const globalPercent = totalAll > 0 ? Math.round((totalOwned / totalAll) * 100) : 0;
  return {
    rows,
    global: { owned: totalOwned, total: totalAll, percent: globalPercent },
  };
}

function formatVersionEt(rawVersion) {
  const match = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(String(rawVersion ?? "").trim());
  if (!match) return "";

  const [year, month, day, hour, minute, second] = match.slice(1).map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day, hour, minute, second));

  const isExactUtcDate =
    !Number.isNaN(utcDate.getTime()) &&
    utcDate.getUTCFullYear() === year &&
    utcDate.getUTCMonth() === month - 1 &&
    utcDate.getUTCDate() === day &&
    utcDate.getUTCHours() === hour &&
    utcDate.getUTCMinutes() === minute &&
    utcDate.getUTCSeconds() === second;

  if (!isExactUtcDate) return "";

  const formattedEt = utcDate.toLocaleString("sv-SE", { timeZone: "America/New_York" });
  return `${formattedEt} ET`;
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fitText(ctx, text, maxWidth) {
  const str = String(text ?? "");
  if (maxWidth <= 0) return "";
  if (ctx.measureText(str).width <= maxWidth) return str;

  const ellipsis = "…";
  if (ctx.measureText(ellipsis).width > maxWidth) return "";

  let low = 1;
  let high = str.length - 1;
  let best = "";

  while (low <= high) {
    const mid = (low + high) >>> 1;
    const candidate = `${str.slice(0, mid)}${ellipsis}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      best = candidate;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return best || ellipsis;
}

function drawBar(ctx, x, y, w, h, ratio, trackColor, fillColor) {
  roundedRectPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = trackColor;
  ctx.fill();

  const safeRatio = Math.min(Math.max(toSafeNumber(ratio), 0), 1);
  if (safeRatio === 0) return;

  roundedRectPath(ctx, x, y, Math.max(h, w * safeRatio), h, h / 2);
  ctx.fillStyle = fillColor;
  ctx.fill();
}

function getOptionsTableMetrics(ctx, activeOptionItems, maxWidth) {
  const table = buildOptionTable(activeOptionItems, OPTION_TABLE_COLUMNS);
  if (table.rowCount === 0 || maxWidth <= 0) {
    return { table, colWidths: [], totalWidth: 0, totalHeight: 0 };
  }

  ctx.save();
  ctx.font = `600 13px ${FONT_STACK}`;
  const colCount = table.columnCount;
  const colWidths = Array(colCount).fill(0);

  for (const row of table.rows) {
    for (let col = 0; col < row.length; col++) {
      const item = row[col];
      const textWidth = ctx.measureText(`${item.prefix}${item.state}`).width;
      if (textWidth > colWidths[col]) {
        colWidths[col] = textWidth;
      }
    }
  }
  ctx.restore();

  const gapsWidth = OPTION_TABLE_COL_GAP_PX * Math.max(0, colCount - 1);
  let totalWidth = colWidths.reduce((sum, w) => sum + w, 0) + gapsWidth;

  if (totalWidth > maxWidth) {
    const usableWidth = Math.max(0, maxWidth - gapsWidth);
    const rawSum = colWidths.reduce((sum, w) => sum + w, 0);
    if (rawSum > 0) {
      for (let i = 0; i < colWidths.length; i++) {
        colWidths[i] = (colWidths[i] / rawSum) * usableWidth;
      }
    }
    totalWidth = maxWidth;
  }

  const totalHeight = table.rowCount * OPTION_LINE_HEIGHT_PX;
  return { table, colWidths, totalWidth, totalHeight };
}

function drawActiveOptionsTable(ctx, theme, metrics, rightEdgeX, firstLineY) {
  const { table, colWidths, totalWidth } = metrics;
  if (!table || table.rowCount === 0 || totalWidth <= 0) return 0;

  ctx.save();
  ctx.font = `600 13px ${FONT_STACK}`;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";

  const tableStartX = rightEdgeX - totalWidth;

  for (let rowIdx = 0; rowIdx < table.rows.length; rowIdx++) {
    const row = table.rows[rowIdx];
    const lineY = firstLineY + rowIdx * OPTION_LINE_HEIGHT_PX;
    let cellX = tableStartX;

    for (let colIdx = 0; colIdx < table.columnCount; colIdx++) {
      const colW = colWidths[colIdx] ?? 0;
      const item = row[colIdx];
      if (item && colW > 0) {
        const fullText = `${item.prefix}${item.state}`;
        const fitted = fitText(ctx, fullText, colW);
        if (fitted) {
          const fittedPrefix = fitted.slice(0, Math.min(item.prefix.length, fitted.length));
          const fittedState = fitted.slice(fittedPrefix.length);

          if (fittedPrefix) {
            ctx.fillStyle = theme.text;
            ctx.fillText(fittedPrefix, cellX, lineY);
          }
          if (fittedState) {
            const prefixWidth = ctx.measureText(fittedPrefix).width;
            ctx.fillStyle = theme.accent;
            ctx.fillText(fittedState, cellX + prefixWidth, lineY);
          }
        }
      }
      cellX += colW + OPTION_TABLE_COL_GAP_PX;
    }
  }

  ctx.restore();
  return totalWidth;
}

function computeCardHeight(ctx, info, activeOptionItems) {
  const { width, pad, card } = LAYOUT;
  const innerW = width - pad * 2 - card.innerPad * 2;
  const rightEdgeX = card.innerPad + innerW;

  ctx.save();
  ctx.font = `800 44px ${FONT_STACK}`;
  const labelWidth = ctx.measureText(String(info?.label ?? "")).width;
  ctx.restore();

  const textX = card.innerPad + labelWidth + RANK_TEXT_GAP_PX;
  const baseTextW = Math.max(0, rightEdgeX - textX);
  const maxOptionsW = Math.floor(baseTextW * 0.55);
  const metrics = getOptionsTableMetrics(ctx, activeOptionItems, maxOptionsW);

  // Reserve vertical headroom inside the rank block only when the options table exceeds the baseline height.
  const optionsExtraHeight = Math.max(0, metrics.totalHeight - card.rankBlockHeight);
  return CARD_BASE_CONTENT_HEIGHT + optionsExtraHeight + card.innerPad * 2;
}

function drawMasteryCard(ctx, theme, info, global, activeOptionItems = [], cardHeight = CARD_BASE_CONTENT_HEIGHT + LAYOUT.card.innerPad * 2) {
  const { pad, width, card } = LAYOUT;
  const cardX = pad;
  const cardY = pad;
  const cardW = width - pad * 2;
  const innerX = cardX + card.innerPad;
  const innerW = cardW - card.innerPad * 2;
  const rightEdgeX = innerX + innerW;
  const muted = withAlpha(theme.text, 0.65);

  roundedRectPath(ctx, cardX, cardY, cardW, cardHeight, card.radius);
  ctx.fillStyle = theme.panel;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = theme.border;
  ctx.stroke();

  let cursor = cardY + card.innerPad;
  ctx.textBaseline = "alphabetic";

  ctx.font = `800 44px ${FONT_STACK}`;
  ctx.fillStyle = theme.accent;
  ctx.textAlign = "left";
  const rankLabel = String(info?.label ?? "");
  ctx.fillText(rankLabel, innerX, cursor + 42);
  const labelWidth = ctx.measureText(rankLabel).width;

  const textX = innerX + labelWidth + RANK_TEXT_GAP_PX;
  const baseTextW = Math.max(0, rightEdgeX - textX);
  // Allocate up to 70% of the remaining header width so 3-column options stay readable next to rank info.
  const maxOptionsW = Math.floor(baseTextW * 0.7);
  const optionsMetrics = getOptionsTableMetrics(ctx, activeOptionItems, maxOptionsW);
  const optionsWidth = drawActiveOptionsTable(ctx, theme, optionsMetrics, rightEdgeX, cursor + 16);
  const textW = Math.max(0, baseTextW - optionsWidth - (optionsWidth > 0 ? OPTION_BADGE_GAP_PX : 0));

  const xpToNext = toSafeNumber(info?.xpToNextRank);
  const xpInCurrent = toSafeNumber(info?.xpInCurrentRank);
  const toNext = Math.max(0, xpToNext - xpInCurrent);

  ctx.font = `600 18px ${FONT_STACK}`;
  ctx.fillStyle = theme.text;
  ctx.textAlign = "left";
  ctx.fillText(
    fitText(
      ctx,
      `Next rank in ${formatNumber(toNext)} (${formatNumber(xpInCurrent)} / ${formatNumber(xpToNext)})`,
      textW
    ),
    textX,
    cursor + 22
  );

  ctx.font = `500 16px ${FONT_STACK}`;
  ctx.fillStyle = muted;
  ctx.textAlign = "left";
  ctx.fillText(fitText(ctx, `Total : ${formatNumber(info?.totalXp)}`, textW), textX, cursor + 46);

  const rankBlockActualHeight = Math.max(card.rankBlockHeight, optionsMetrics.totalHeight);
  cursor += rankBlockActualHeight + card.rankToBarGap;

  drawBar(
    ctx,
    innerX,
    cursor,
    innerW,
    card.masteryBarHeight,
    toSafeNumber(info?.percent) / 100,
    theme.bg,
    theme.accent
  );
  cursor += card.masteryBarHeight + card.barToDividerGap;

  ctx.fillStyle = theme.border;
  ctx.fillRect(innerX, cursor, innerW, card.dividerHeight);
  cursor += card.dividerHeight + card.dividerToGlobalGap;

  ctx.font = `700 17px ${FONT_STACK}`;
  ctx.fillStyle = theme.text;
  ctx.textAlign = "left";
  ctx.fillText("Global progression", innerX, cursor + card.globalHeaderHeight);

  ctx.font = `600 15px ${FONT_STACK}`;
  ctx.fillStyle = muted;
  ctx.textAlign = "right";
  ctx.fillText(
    `${formatNumber(global.owned)}/${formatNumber(global.total)} · ${global.percent}%`,
    rightEdgeX,
    cursor + card.globalHeaderHeight
  );
  cursor += card.globalHeaderHeight + card.globalHeaderToBarGap;

  drawBar(ctx, innerX, cursor, innerW, card.globalBarHeight, global.percent / 100, theme.bg, theme.accent);
}

function drawStatsGrid(ctx, theme, rows, originY) {
  const { pad, width, gridColumns, gridGap, cellHeight } = LAYOUT;
  const gridW = width - pad * 2;
  const cellW = (gridW - gridGap * (gridColumns - 1)) / gridColumns;
  const innerPadX = 10;
  const innerW = Math.max(0, cellW - innerPadX * 2);
  const muted = withAlpha(theme.text, 0.65);
  const completedFill = withAlpha(theme.accent, 0.16);

  rows.forEach((row, index) => {
    const col = index % gridColumns;
    const line = Math.floor(index / gridColumns);
    const x = pad + col * (cellW + gridGap);
    const y = originY + line * (cellHeight + gridGap);
    const isCompleted = toSafeNumber(row.percent) >= 100;

    roundedRectPath(ctx, x, y, cellW, cellHeight, 10);
    ctx.fillStyle = isCompleted ? completedFill : theme.panel;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = isCompleted ? theme.accent : theme.border;
    ctx.stroke();

    const useStackedLayout = cellW < 230;
    const valueText = `${formatNumber(row.owned)}/${formatNumber(row.total)} · ${row.percent}%`;
    ctx.textBaseline = "alphabetic";

    if (useStackedLayout) {
      ctx.font = `600 12.5px ${FONT_STACK}`;
      ctx.fillStyle = theme.text;
      ctx.textAlign = "left";
      ctx.fillText(fitText(ctx, row.label, Math.max(innerW, MIN_LABEL_WIDTH_PX)), x + innerPadX, y + 18);

      ctx.font = `500 11.5px ${FONT_STACK}`;
      ctx.fillStyle = muted;
      ctx.textAlign = "left";
      ctx.fillText(fitText(ctx, valueText, innerW), x + innerPadX, y + 35);

      drawBar(ctx, x + innerPadX, y + 45, innerW, 5, row.percent / 100, theme.bg, theme.accent);
      return;
    }

    ctx.font = `500 12.5px ${FONT_STACK}`;
    ctx.fillStyle = muted;
    ctx.textAlign = "right";
    ctx.fillText(valueText, x + cellW - 12, y + 23);
    const valueWidth = ctx.measureText(valueText).width;

    ctx.font = `600 13.5px ${FONT_STACK}`;
    ctx.fillStyle = theme.text;
    ctx.textAlign = "left";
    const availableLabelW = Math.max(0, cellW - 24 - valueWidth - 8);
    ctx.fillText(fitText(ctx, row.label, availableLabelW), x + 12, y + 23);

    drawBar(ctx, x + 12, y + 35, cellW - 24, 6, row.percent / 100, theme.bg, theme.accent);
  });
}

function drawFooter(ctx, theme, projectUrl, versionText, height) {
  const { pad, width } = LAYOUT;
  const baselineY = height - pad + 2;
  const availableWidth = width - pad * 2;

  ctx.font = `500 13px ${FONT_STACK}`;
  ctx.fillStyle = withAlpha(theme.text, 0.55);
  ctx.textBaseline = "alphabetic";

  let versionWidth = 0;
  if (versionText) {
    const label = `WCT Version ${versionText}`;
    ctx.textAlign = "right";
    ctx.fillText(label, width - pad, baselineY);
    versionWidth = ctx.measureText(label).width;
  }

  if (projectUrl) {
    const maxUrlWidth = versionWidth > 0
      ? Math.max(0, availableWidth - versionWidth - FOOTER_COLUMN_GAP_PX)
      : availableWidth;

    if (maxUrlWidth > 0) {
      ctx.textAlign = "left";
      ctx.fillText(fitText(ctx, projectUrl, maxUrlWidth), pad, baselineY);
    }
  }
}

export async function generateShareImage({ wf: injectedWf, usePlayerTheme = false } = {}) {
  const wf = assertHostApi(injectedWf);
  const theme = loadTheme(wf, { usePlayerTheme });
  const info = wf.mastery.getInfo(wf.storage.load());
  const { rows, global } = collectStats(wf);
  const versionText = formatVersionEt(wf.WCT_VERSION);
  const projectUrl = sanitizeProjectUrl(wf.PROJECT_URL);
  const activeOptionItems = loadActiveOptionItems(wf);

  const { pad, width, exportScale, sectionGap, gridColumns, gridGap, cellHeight, footerHeight } = LAYOUT;

  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  if (!measureCtx) throw new Error("2D canvas context unavailable");

  const cardHeight = computeCardHeight(measureCtx, info, activeOptionItems);
  const gridLines = Math.ceil(rows.length / gridColumns);
  const gridHeight = gridLines > 0 ? gridLines * cellHeight + (gridLines - 1) * gridGap : 0;
  const height =
    pad + cardHeight + (gridHeight ? sectionGap + gridHeight : 0) + sectionGap + footerHeight + pad;

  const canvas = document.createElement("canvas");
  canvas.width = width * exportScale;
  canvas.height = height * exportScale;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");
  ctx.scale(exportScale, exportScale);

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  drawMasteryCard(ctx, theme, info, global, activeOptionItems, cardHeight);
  if (gridHeight > 0) {
    drawStatsGrid(ctx, theme, rows, pad + cardHeight + sectionGap);
  }

  drawFooter(ctx, theme, projectUrl, versionText, height);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed"))), "image/png");
  });
}

export function blobToDataUrl(blob) {
  if (!(blob instanceof Blob)) {
    return Promise.reject(new TypeError("Expected a valid Blob to convert to data URL"));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => reject(reader.error || new Error("Failed to read PNG blob as data URL"));
    reader.readAsDataURL(blob);
  });
}

export function downloadShareBlob(blob, filename = DEFAULT_FILENAME) {
  if (!(blob instanceof Blob)) {
    throw new TypeError("Expected a valid Blob to download");
  }
  const safeFilename = sanitizeFilename(filename);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = safeFilename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_URL_DELAY_MS);
}

export function createFullscreenViewerController({
  viewerEl,
  stageEl,
  imgEl,
  closeBtnEl,
} = {}) {
  if (!viewerEl || !stageEl || !imgEl) {
    return {
      open: () => {},
      close: () => {},
      destroy: () => {},
    };
  }

  let panX = 0;
  let panY = 0;
  let fitScale = 1;
  let zoomScale = 1;
  let isPanning = false;
  let hasDragged = false;
  let activePointerId = null;
  let panStartX = 0;
  let panStartY = 0;
  let pointerDownClientX = 0;
  let pointerDownClientY = 0;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let currentDataUrl = "";
  const activePointers = new Map();

  function clampZoom(value) {
    return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
  }

  function getEffectiveScale() {
    return fitScale * zoomScale;
  }

  function applyTransform() {
    imgEl.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${getEffectiveScale()})`;
  }

  function layoutImage() {
    const stageRect = stageEl.getBoundingClientRect();
    const natW = imgEl.naturalWidth;
    const natH = imgEl.naturalHeight;
    zoomScale = 1;

    if (!stageRect || !natW || !natH || stageRect.width <= 0 || stageRect.height <= 0) {
      fitScale = 1;
      panX = 0;
      panY = 0;
      applyTransform();
      return;
    }

    const heightScale = stageRect.height / natH;
    const widthScale = stageRect.width / natW;
    fitScale = Math.min(heightScale, Math.max(widthScale, heightScale * 0.65));

    const scaledW = natW * getEffectiveScale();
    const scaledH = natH * getEffectiveScale();
    panX = scaledW <= stageRect.width ? (stageRect.width - scaledW) / 2 : 0;
    panY = scaledH <= stageRect.height ? (stageRect.height - scaledH) / 2 : 0;
    applyTransform();
  }

  function zoomAroundPoint(nextZoom, clientX, clientY) {
    const stageRect = stageEl.getBoundingClientRect();
    if (!stageRect) return;

    const clamped = clampZoom(nextZoom);
    const prevScale = getEffectiveScale();
    zoomScale = clamped;
    const nextScale = getEffectiveScale();
    if (prevScale === 0 || nextScale === prevScale) {
      applyTransform();
      return;
    }

    const anchorX = clientX - stageRect.left;
    const anchorY = clientY - stageRect.top;
    panX = anchorX - ((anchorX - panX) / prevScale) * nextScale;
    panY = anchorY - ((anchorY - panY) / prevScale) * nextScale;
    applyTransform();
  }

  function getPointerDistance(p1, p2) {
    return Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY);
  }

  function getPointerMidpoint(p1, p2) {
    return {
      clientX: (p1.clientX + p2.clientX) / 2,
      clientY: (p1.clientY + p2.clientY) / 2,
    };
  }

  function close() {
    isPanning = false;
    hasDragged = false;
    activePointerId = null;
    activePointers.clear();
    stageEl.classList.remove("dragging");
    viewerEl.classList.remove("visible");
  }

  function open(dataUrl) {
    if (!dataUrl) return;
    currentDataUrl = dataUrl;
    hasDragged = false;
    activePointers.clear();
    viewerEl.classList.add("visible");

    const onLoaded = () => layoutImage();
    if (imgEl.src === currentDataUrl && imgEl.complete && imgEl.naturalWidth > 0) {
      requestAnimationFrame(onLoaded);
    } else {
      imgEl.addEventListener("load", onLoaded, { once: true });
      imgEl.src = currentDataUrl;
    }
  }

  function onPointerDown(event) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (event.target !== imgEl && event.target !== stageEl) return;

    event.preventDefault();
    activePointers.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });

    if (activePointers.size === 2) {
      const [p1, p2] = Array.from(activePointers.values());
      pinchStartDist = Math.max(1, getPointerDistance(p1, p2));
      pinchStartZoom = zoomScale;
      isPanning = false;
      hasDragged = true;
      stageEl.classList.remove("dragging");
      return;
    }

    if (event.target !== imgEl) return;

    isPanning = true;
    hasDragged = false;
    activePointerId = event.pointerId;
    pointerDownClientX = event.clientX;
    pointerDownClientY = event.clientY;
    panStartX = event.clientX - panX;
    panStartY = event.clientY - panY;
    stageEl.classList.add("dragging");
    stageEl.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (activePointers.has(event.pointerId)) {
      activePointers.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });
    }

    if (activePointers.size === 2) {
      event.preventDefault();
      const [p1, p2] = Array.from(activePointers.values());
      const dist = Math.max(1, getPointerDistance(p1, p2));
      const mid = getPointerMidpoint(p1, p2);
      zoomAroundPoint(pinchStartZoom * (dist / pinchStartDist), mid.clientX, mid.clientY);
      return;
    }

    if (!isPanning || event.pointerId !== activePointerId) return;
    event.preventDefault();

    if (!hasDragged && Math.hypot(event.clientX - pointerDownClientX, event.clientY - pointerDownClientY) >= DRAG_THRESHOLD_PX) {
      hasDragged = true;
    }

    panX = event.clientX - panStartX;
    panY = event.clientY - panStartY;
    applyTransform();
  }

  function onPointerStop(event) {
    if (event?.pointerId !== undefined) {
      activePointers.delete(event.pointerId);
    }
    if (activePointers.size < 2) {
      pinchStartDist = 0;
    }

    if (!isPanning) return;
    if (event?.pointerId !== undefined && activePointerId !== null && event.pointerId !== activePointerId) return;

    isPanning = false;
    activePointerId = null;
    stageEl.classList.remove("dragging");
    if (event?.pointerId !== undefined && stageEl.hasPointerCapture?.(event.pointerId)) {
      stageEl.releasePointerCapture(event.pointerId);
    }
  }

  function onWheel(event) {
    event.preventDefault();
    const delta = -event.deltaY * WHEEL_ZOOM_FACTOR;
    zoomAroundPoint(zoomScale * (1 + delta), event.clientX, event.clientY);
  }

  function onStageClick(event) {
    if (hasDragged) {
      hasDragged = false;
      return;
    }
    if (event.target === stageEl) {
      close();
    }
  }

  function onDragStart(event) {
    event.preventDefault();
  }

  stageEl.addEventListener("pointerdown", onPointerDown);
  stageEl.addEventListener("pointermove", onPointerMove);
  stageEl.addEventListener("pointerup", onPointerStop);
  stageEl.addEventListener("pointercancel", onPointerStop);
  stageEl.addEventListener("wheel", onWheel, { passive: false });
  stageEl.addEventListener("click", onStageClick);
  imgEl.addEventListener("dragstart", onDragStart);
  closeBtnEl?.addEventListener("click", close);

  return {
    open,
    close,
    destroy() {
      close();
      stageEl.removeEventListener("pointerdown", onPointerDown);
      stageEl.removeEventListener("pointermove", onPointerMove);
      stageEl.removeEventListener("pointerup", onPointerStop);
      stageEl.removeEventListener("pointercancel", onPointerStop);
      stageEl.removeEventListener("wheel", onWheel);
      stageEl.removeEventListener("click", onStageClick);
      imgEl.removeEventListener("dragstart", onDragStart);
      closeBtnEl?.removeEventListener("click", close);
    },
  };
}