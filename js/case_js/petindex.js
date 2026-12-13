/**
 * PetCure Inline SVG Icon Library
 * Replaces Lucide CDN with self-contained SVG definitions.
 * Each icon is a pure SVG path, 24x24 viewBox, stroke-based.
 */
const PetCureIcons = (function() {
  'use strict';

  /* stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" */
  const icons = {
    'activity': '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'battery': '<rect x="1" y="6" width="18" height="12" rx="2" ry="2"/><line x1="23" y1="13" x2="23" y2="11"/>',
    'bell-ring': '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M2 8c0-2.2.7-4.3 2-6"/><path d="M22 8a10 10 0 0 0-2-6"/>',
    'bot': '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/>',
    'brain': '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>',
    'briefcase': '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'building': '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    'calendar-check': '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/>',
    'camera': '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    'check': '<polyline points="20 6 9 17 4 12"/>',
    'check-check': '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    'clipboard-check': '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1" ry="1"/><path d="m9 14 2 2 4-4"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'clock-alert': '<path d="M12 2a10 10 0 1 0 7.38 16.84"/><polyline points="12 6 12 12 14 14"/><path d="M22 20v.01"/><path d="M22 13v3"/>',
    'crown': '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
    'dna': '<path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M2 9c6.667-6 13.333 0 20-6"/><path d="M15 2c-1.798 2-2.519 3.997-2.807 5.995"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/><path d="m6.5 12.5 1 1"/>',
    'eye': '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    'feather': '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
    'file-heart': '<path d="M4 6V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2H4"/><polyline points="14 2 14 8 20 8"/><path d="M10.29 10.86A2 2 0 0 1 14 12.5c0 2-3 4-3 4s-3-2-3-4c0-1.1.9-2 2-2a2 2 0 0 1 .29.36z"/>',
    'heart': '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    'heart-pulse': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l1.5-3 2 6.5 1.5-3.5H20.78"/>',
    'help-circle': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'info': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'paw-print': '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/><circle cx="4.5" cy="8" r="2"/>',
    'percent': '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    'printer': '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    'shield-plus': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    'signal': '<line x1="2" y1="20" x2="2" y2="20"/><line x1="7" y1="20" x2="7" y2="14"/><line x1="12" y1="20" x2="12" y2="8"/><line x1="17" y1="20" x2="17" y2="4"/><line x1="22" y1="20" x2="22" y2="2"/>',
    'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    'stethoscope': '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'truck': '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    'users': '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'video': '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',
    'watch': '<circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/>',
    'wifi': '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    'x': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  };

  function getSVG(name, widthPx, heightPx) {
    const path = icons[name];
    if (!path) {
      console.warn(`[PetCureIcons] Unknown icon: ${name}`);
      return `<svg width="${widthPx||24}" height="${heightPx||24}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/></svg>`;
    }
    return `<svg width="${widthPx||24}" height="${heightPx||24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${path}</svg>`;
  }

  /* Replace all <i data-lucide="..."> elements with inline SVGs */
  function createIcons() {
    document.querySelectorAll('[data-lucide]').forEach(el => {
      const name = el.getAttribute('data-lucide');
      if (!name) return;

      // Extract width/height from inline style (e.g. style="width:20px; height:20px;")
      const style = el.getAttribute('style') || '';
      const wMatch = style.match(/width:\s*(\d+)px/);
      const hMatch = style.match(/height:\s*(\d+)px/);
      const w = wMatch ? parseInt(wMatch[1]) : 24;
      const h = hMatch ? parseInt(hMatch[1]) : 24;

      const svgString = getSVG(name, w, h);
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgString, 'image/svg+xml');
      const svg = doc.documentElement;

      // Transfer class and other attributes from <i>
      const cls = el.getAttribute('class');
      if (cls) svg.setAttribute('class', cls);
      if (style) {
        // Keep non-width/height styles
        const cleanedStyle = style
          .replace(/width:\s*\d+px[;]?\s*/g, '')
          .replace(/height:\s*\d+px[;]?\s*/g, '')
          .trim();
        if (cleanedStyle) svg.setAttribute('style', cleanedStyle);
      }
      svg.style.display = 'inline-block';
      svg.style.verticalAlign = 'middle';

      el.replaceWith(svg);
    });
  }

  return { createIcons, getSVG, icons };
})();

/* Expose as global 'lucide' namespace so existing code using lucide.createIcons() still works */
const lucide = PetCureIcons;

/* ═══════════════════════════════════════════════════════════════════════
   PETCURE SELF-HOSTED GRAPH & DATA VISUALIZATION ENGINE
   Zero external libraries · High-DPI Retina · Interactive Tooltips
   Responsive Canvas ResizeObserver · Smooth Easing Animations
   ═══════════════════════════════════════════════════════════════════════ */

const PetCureCharts = (function() {
  'use strict';

  // Brand Palette Constants
  const PC = {
    orange:       '#FF8A24',
    orangeHover:  '#FF7500',
    orangeLight:  '#FFB36B',
    orangePale:   '#FFF0DF',
    green:        '#259B69',
    greenLight:   '#5EC99A',
    greenPale:    '#E7F6EE',
    dark:         '#202020',
    grey:         '#6B7280',
    greyLight:    '#E5E7EB',
    greyBorder:   '#EDE5DC',
    red:          '#E84646',
    white:        '#FFFFFF',
    textMain:     '#1F2937',
    textMuted:    '#9CA3AF'
  };

  // Helper: Hex with opacity
  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Helper: Cubic spline / bezier calculation
  function getControlPoints(p0, p1, p2, t = 0.25) {
    const d01 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    const d12 = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const fa = t * d01 / (d01 + d12 || 1);
    const fb = t * d12 / (d01 + d12 || 1);
    return {
      cp1: { x: p1.x - fa * (p2.x - p0.x), y: p1.y - fa * (p2.y - p0.y) },
      cp2: { x: p1.x + fb * (p2.x - p0.x), y: p1.y + fb * (p2.y - p0.y) }
    };
  }

  // Tooltip DOM instance
  let _tooltipEl = null;
  function getTooltipEl() {
    if (!_tooltipEl) {
      _tooltipEl = document.createElement('div');
      _tooltipEl.className = 'petcure-chart-tooltip';
      document.body.appendChild(_tooltipEl);
    }
    return _tooltipEl;
  }

  function showTooltip(e, title, value, sub) {
    const tt = getTooltipEl();
    let html = '';
    if (title) html += `<div class="petcure-chart-tooltip-title">${title}</div>`;
    if (value) html += `<div class="petcure-chart-tooltip-value">${value}</div>`;
    if (sub) html += `<div class="petcure-chart-tooltip-sub">${sub}</div>`;
    tt.innerHTML = html;
    tt.classList.add('visible');

    const pad = 12;
    let x = e.clientX;
    let y = e.clientY - pad;
    const rect = tt.getBoundingClientRect();
    if (x - rect.width / 2 < 8) x = rect.width / 2 + 8;
    if (x + rect.width / 2 > window.innerWidth - 8) x = window.innerWidth - rect.width / 2 - 8;
    if (y - rect.height < 8) y = e.clientY + rect.height + pad;

    tt.style.left = `${x}px`;
    tt.style.top = `${y}px`;
  }

  function hideTooltip() {
    if (_tooltipEl) _tooltipEl.classList.remove('visible');
  }

  // Canvas Setup with DPR Scaling and Dimensions
  function setupCanvas(canvas) {
    const parent = canvas.parentElement;
    const parentRect = parent ? parent.getBoundingClientRect() : { width: 400, height: 260 };
    const width = Math.round(parentRect.width) || 400;
    const height = Math.round(parentRect.height) || 260;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.textBaseline = 'middle';

    return { ctx, width, height, dpr };
  }

  // Easing function
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // Track active animation loops per canvas
  const _activeAnims = new Map();

  function runAnimation(canvas, duration, renderFrame) {
    if (_activeAnims.has(canvas)) {
      cancelAnimationFrame(_activeAnims.get(canvas));
    }
    const startTime = performance.now();
    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      renderFrame(eased);
      if (progress < 1) {
        _activeAnims.set(canvas, requestAnimationFrame(tick));
      } else {
        _activeAnims.delete(canvas);
      }
    }
    _activeAnims.set(canvas, requestAnimationFrame(tick));
  }

  /* ──────────────────────────────────────────────────────────────────
     1. PET POPULATION CHART (Vertical Dual Comparison Bar Chart)
     ────────────────────────────────────────────────────────────────── */
  function renderPetPopulationChart(canvas) {
    if (!canvas) return;

    let hoverIndex = -1;

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const margin = { top: 40, right: 30, bottom: 45, left: 55 };
      const chartW = width - margin.left - margin.right;
      const chartH = height - margin.top - margin.bottom;

      // Data
      const data = [
        { label: '2025 (Estimated)', value: 39.2, displayVal: '39.2M' },
        { label: '2030 (Forecast)', value: 51.8, displayVal: '51.8M' }
      ];
      const maxY = 60;
      const steps = 6; // 0, 10, 20, 30, 40, 50, 60

      // Draw Grid Lines & Y Axis
      ctx.strokeStyle = PC.greyLight;
      ctx.lineWidth = 1;
      ctx.fillStyle = PC.grey;
      ctx.font = '11px Segoe UI, system-ui, sans-serif';
      ctx.textAlign = 'right';

      for (let i = 0; i <= steps; i++) {
        const val = (maxY / steps) * i;
        const y = margin.top + chartH - (i / steps) * chartH;
        ctx.beginPath();
        ctx.moveTo(margin.left, y);
        ctx.lineTo(margin.left + chartW, y);
        ctx.stroke();
        ctx.fillText(val + 'M', margin.left - 8, y);
      }

      // Bar Dimensions
      const barWidth = Math.min(chartW * 0.28, 88);
      const slotWidth = chartW / 2;
      const barCenters = [
        margin.left + slotWidth * 0.5,
        margin.left + slotWidth * 1.5
      ];

      // Draw connecting CAGR badge between bars
      if (animProgress > 0.6) {
        const badgeProgress = (animProgress - 0.6) / 0.4;
        ctx.save();
        ctx.globalAlpha = badgeProgress;
        const x1 = barCenters[0] + barWidth * 0.55;
        const x2 = barCenters[1] - barWidth * 0.55;
        const yTop1 = margin.top + chartH - (data[0].value / maxY) * chartH;
        const yTop2 = margin.top + chartH - (data[1].value / maxY) * chartH;
        const midX = (x1 + x2) / 2;
        const midY = (yTop1 + yTop2) / 2 - 12;

        // Dashed connector
        ctx.strokeStyle = PC.orange;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x1, yTop1);
        ctx.quadraticCurveTo(midX, midY - 14, x2, yTop2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Badge pill
        const pillText = '+32.1% (5.7% CAGR)';
        ctx.font = 'bold 10.5px Segoe UI, system-ui, sans-serif';
        const pillW = ctx.measureText(pillText).width + 16;
        const pillH = 22;
        ctx.fillStyle = PC.orangePale;
        ctx.strokeStyle = PC.orange;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(midX - pillW / 2, midY - pillH / 2 - 14, pillW, pillH, 11);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = PC.orange;
        ctx.textAlign = 'center';
        ctx.fillText(pillText, midX, midY - 14);
        ctx.restore();
      }

      // Draw Bars
      data.forEach((d, i) => {
        const x = barCenters[i] - barWidth / 2;
        const barH = (d.value / maxY) * chartH * animProgress;
        const y = margin.top + chartH - barH;
        const isHovered = (hoverIndex === i);

        // Bar Gradient
        const grad = ctx.createLinearGradient(0, y, 0, margin.top + chartH);
        if (i === 1) {
          grad.addColorStop(0, isHovered ? PC.orangeHover : PC.orange);
          grad.addColorStop(1, hexToRgba(PC.orange, 0.45));
        } else {
          grad.addColorStop(0, isHovered ? '#FF9E4A' : PC.orangeLight);
          grad.addColorStop(1, hexToRgba(PC.orangeLight, 0.35));
        }

        ctx.save();
        if (isHovered) {
          ctx.shadowColor = hexToRgba(PC.orange, 0.35);
          ctx.shadowBlur = 12;
        }

        // Rounded bar
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, [8, 8, 0, 0]);
        ctx.fill();

        ctx.strokeStyle = i === 1 ? PC.orange : PC.orangeLight;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();
        ctx.restore();

        // Top Value Pill
        if (animProgress > 0.4) {
          ctx.save();
          ctx.font = 'bold 12.5px Segoe UI, system-ui, sans-serif';
          ctx.fillStyle = PC.dark;
          ctx.textAlign = 'center';
          ctx.fillText(d.displayVal, barCenters[i], y - 14);

          ctx.font = '600 10px Segoe UI, system-ui, sans-serif';
          ctx.fillStyle = PC.grey;
          ctx.fillText('Urban & Tier-1/2', barCenters[i], y - 2);
          ctx.restore();
        }

        // X Axis Label
        ctx.save();
        ctx.font = isHovered ? 'bold 12px Segoe UI, system-ui, sans-serif' : '600 11.5px Segoe UI, system-ui, sans-serif';
        ctx.fillStyle = isHovered ? PC.orange : PC.dark;
        ctx.textAlign = 'center';
        ctx.fillText(d.label, barCenters[i], margin.top + chartH + 20);
        ctx.restore();
      });

      // Bottom baseline
      ctx.strokeStyle = PC.dark;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(margin.left, margin.top + chartH);
      ctx.lineTo(margin.left + chartW, margin.top + chartH);
      ctx.stroke();

      canvas._chartMeta = { margin, chartW, chartH, barWidth, barCenters, data };
    }

    runAnimation(canvas, 750, draw);

    // Hover handler
    function onMouseMove(e) {
      if (!canvas._chartMeta) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const { barWidth, barCenters, data, margin, chartH } = canvas._chartMeta;

      let found = -1;
      data.forEach((d, i) => {
        const x = barCenters[i] - barWidth / 2;
        const y = margin.top;
        if (mx >= x && mx <= x + barWidth && my >= y && my <= margin.top + chartH) {
          found = i;
        }
      });

      if (found !== hoverIndex) {
        hoverIndex = found;
        draw(1);
      }

      if (found >= 0) {
        const item = data[found];
        showTooltip(e, item.label, `${item.value}M Companion Pets`, 'India Urban Pet Population · Euromonitor / MARS Industry Study');
      } else {
        hideTooltip();
      }
    }

    canvas.onmousemove = onMouseMove;
    canvas.onmouseleave = () => {
      hoverIndex = -1;
      draw(1);
      hideTooltip();
    };
  }

  /* ──────────────────────────────────────────────────────────────────
     2. MARKET OPPORTUNITY DOUGHNUT CHART (Section 05)
     ────────────────────────────────────────────────────────────────── */
  function renderMarketOpportunityChart(canvas) {
    if (!canvas) return;

    const segments = [
      { label: 'Veterinary Services', pct: 38, value: '₹19.9B', color: PC.orange },
      { label: 'Pet Food & Nutrition', pct: 29, value: '₹15.2B', color: PC.green },
      { label: 'Pet Accessories & OTC', pct: 20, value: '₹10.5B', color: PC.orangeLight },
      { label: 'Preventive & Wellness', pct: 13, value: '₹6.8B', color: PC.greenLight }
    ];

    let hoverSlice = -1;
    const centerValEl = canvas.parentElement.querySelector('.donut-center-value');
    const centerLblEl = canvas.parentElement.querySelector('.donut-center-label');

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const outerR = Math.min(width, height) * 0.44;
      const innerR = outerR * 0.68;

      let startAngle = -Math.PI / 2;
      const totalPct = 100;

      segments.forEach((seg, i) => {
        const sliceAngle = (seg.pct / totalPct) * Math.PI * 2 * animProgress;
        const endAngle = startAngle + sliceAngle;
        const isHovered = (hoverSlice === i);
        const curOuterR = isHovered ? outerR + 6 : outerR;
        const curInnerR = isHovered ? innerR - 2 : innerR;

        ctx.save();
        if (isHovered) {
          ctx.shadowColor = hexToRgba(seg.color, 0.4);
          ctx.shadowBlur = 10;
        }

        ctx.fillStyle = seg.color;
        ctx.beginPath();
        ctx.arc(cx, cy, curOuterR, startAngle, endAngle, false);
        ctx.arc(cx, cy, curInnerR, endAngle, startAngle, true);
        ctx.closePath();
        ctx.fill();

        // 3px separator between slices
        ctx.strokeStyle = PC.white;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();
        startAngle = endAngle;
      });

      canvas._donutMeta = { cx, cy, outerR, innerR, segments };
    }

    runAnimation(canvas, 800, draw);

    function updateCenter(index) {
      if (!centerValEl || !centerLblEl) return;
      if (index >= 0 && index < segments.length) {
        centerValEl.textContent = segments[index].pct + '%';
        centerValEl.style.color = segments[index].color;
        centerLblEl.textContent = segments[index].value;
      } else {
        centerValEl.textContent = '100%';
        centerValEl.style.color = PC.dark;
        centerLblEl.textContent = 'Total TAM';
      }
    }

    // Sync with HTML breakdown rows
    const rows = document.querySelectorAll('.opp-breakdown-row');
    rows.forEach((row, i) => {
      row.onmouseenter = () => {
        hoverSlice = i;
        draw(1);
        updateCenter(i);
      };
      row.onmouseleave = () => {
        hoverSlice = -1;
        draw(1);
        updateCenter(-1);
      };
    });

    canvas.onmousemove = (e) => {
      if (!canvas._donutMeta) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const { cx, cy, outerR, innerR, segments } = canvas._donutMeta;

      const dx = mx - cx;
      const dy = my - cy;
      const dist = Math.hypot(dx, dy);

      let found = -1;
      if (dist >= innerR - 4 && dist <= outerR + 8) {
        let angle = Math.atan2(dy, dx); // -PI to PI
        if (angle < -Math.PI / 2) angle += Math.PI * 2; // Normalize starting from top (-PI/2)
        const normalizedAngle = angle + Math.PI / 2;

        let accum = 0;
        for (let i = 0; i < segments.length; i++) {
          const sliceRad = (segments[i].pct / 100) * Math.PI * 2;
          if (normalizedAngle >= accum && normalizedAngle < accum + sliceRad) {
            found = i;
            break;
          }
          accum += sliceRad;
        }
      }

      if (found !== hoverSlice) {
        hoverSlice = found;
        draw(1);
        updateCenter(found);
      }

      if (found >= 0) {
        const seg = segments[found];
        showTooltip(e, seg.label, `${seg.value} (${seg.pct}% of Market)`, 'India Pet Care Opportunity TAM 2025–2030');
      } else {
        hideTooltip();
      }
    };

    canvas.onmouseleave = () => {
      hoverSlice = -1;
      draw(1);
      updateCenter(-1);
      hideTooltip();
    };
  }

  /* ──────────────────────────────────────────────────────────────────
     3. EMOTION CURVE LINE / AREA CHART (Section 11)
     ────────────────────────────────────────────────────────────────── */
  let _emotionState = 'current';

  function renderEmotionCurveChart(canvas) {
    if (!canvas) return;

    const stages = ['Discover', 'Register', 'Add Pet', 'Health', 'Find Vet', 'Book Slot', 'Follow-Up'];
    const currentScores = [-1, 0, -1, -2, -2, -2, -1];
    const futureScores  = [1, 2, 2, 2, 2, 2, 2];

    const currentNotes = [
      'Confused (-1): Fragmented contradictory advice online',
      'Neutral (0): Physical paper health card in drawer',
      'Unsure (-1): Multi-pet vaccination records mixed up',
      'Anxious (-2): Missed deworming; panic emergency calls',
      'Frustrated (-2): Calling clinics with doctor unavailable',
      'Exhausted (-2): 40 min waiting in loud clinic lobby',
      'Vulnerable (-1): Paper slips lost; forgets medication refill'
    ];

    const futureNotes = [
      'Hopeful (+1): Verified onboarding & species protocol',
      'Delighted (+2): 30s OTP login & rapid digital profile',
      'Impressed (+2): Smart digital records & vaccine alerts',
      'Confident (+2): Automated proactive care schedule',
      'Empowered (+2): Verified doctor directory & reviews',
      'Relieved (+2): Guaranteed confirmed digital slot; zero lobby wait',
      'Supported (+2): Instant digital prescription & auto-refills'
    ];

    let hoverStage = -1;

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const margin = { top: 35, right: 35, bottom: 45, left: 105 };
      const chartW = width - margin.left - margin.right;
      const chartH = height - margin.top - margin.bottom;

      // Y Scale: +2 (Top) to -2 (Bottom)
      const minY = -2;
      const maxY = 2;
      const yStep = chartH / 4;
      const zeroY = margin.top + chartH / 2;

      const yLabels = [
        { val: 2, text: '+2 Delight 😄' },
        { val: 1, text: '+1 Positive 🙂' },
        { val: 0, text: '0 Neutral 😐' },
        { val: -1, text: '-1 Friction 😟' },
        { val: -2, text: '-2 High Pain 😣' }
      ];

      // Draw Horizontal Grid Lines
      yLabels.forEach((item, idx) => {
        const y = margin.top + idx * yStep;
        ctx.beginPath();
        if (item.val === 0) {
          ctx.strokeStyle = '#9CA3AF';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 5]);
        } else {
          ctx.strokeStyle = PC.greyLight;
          ctx.lineWidth = 1;
          ctx.setLineDash([]);
        }
        ctx.moveTo(margin.left, y);
        ctx.lineTo(margin.left + chartW, y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label
        ctx.font = item.val === 0 ? 'bold 11.5px Segoe UI, sans-serif' : '11px Segoe UI, sans-serif';
        ctx.fillStyle = item.val === 2 ? PC.green : item.val === -2 ? PC.red : PC.grey;
        ctx.textAlign = 'right';
        ctx.fillText(item.text, margin.left - 10, y);
      });

      // Calculate Points
      const xStep = chartW / (stages.length - 1);
      function getY(score) {
        return zeroY - (score / 2) * (chartH / 2);
      }

      const currentPoints = currentScores.map((score, i) => ({
        x: margin.left + i * xStep,
        y: zeroY + (getY(score) - zeroY) * animProgress
      }));

      const futurePoints = futureScores.map((score, i) => ({
        x: margin.left + i * xStep,
        y: zeroY + (getY(score) - zeroY) * animProgress
      }));

      // Helper: Draw smooth curve
      function drawSpline(points, strokeColor, fillColor, isDashed = false) {
        if (points.length < 2) return;

        // Path
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 0; i < points.length - 1; i++) {
          const p0 = i > 0 ? points[i - 1] : points[i];
          const p1 = points[i];
          const p2 = points[i + 1];
          const p3 = i < points.length - 2 ? points[i + 2] : p2;
          const cp = getControlPoints(p0, p1, p2);
          const cpNext = getControlPoints(p1, p2, p3);
          ctx.bezierCurveTo(cp.cp2.x, cp.cp2.y, cpNext.cp1.x, cpNext.cp1.y, p2.x, p2.y);
        }

        // Fill area down to zeroY
        if (fillColor) {
          ctx.save();
          const fillPath = new Path2D();
          fillPath.moveTo(points[0].x, zeroY);
          fillPath.lineTo(points[0].x, points[0].y);
          for (let i = 0; i < points.length - 1; i++) {
            const p0 = i > 0 ? points[i - 1] : points[i];
            const p1 = points[i];
            const p2 = points[i + 1];
            const p3 = i < points.length - 2 ? points[i + 2] : p2;
            const cp = getControlPoints(p0, p1, p2);
            const cpNext = getControlPoints(p1, p2, p3);
            fillPath.bezierCurveTo(cp.cp2.x, cp.cp2.y, cpNext.cp1.x, cpNext.cp1.y, p2.x, p2.y);
          }
          fillPath.lineTo(points[points.length - 1].x, zeroY);
          fillPath.closePath();
          ctx.fillStyle = fillColor;
          ctx.fill(fillPath);
          ctx.restore();
        }

        // Stroke
        ctx.save();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 3;
        if (isDashed) ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Dots
        points.forEach((p, idx) => {
          ctx.save();
          const isPointHovered = (hoverStage === idx);
          ctx.fillStyle = strokeColor;
          ctx.strokeStyle = PC.white;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isPointHovered ? 7 : 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });
      }

      // Draw based on active state: 'current', 'future', or 'compare'
      if (_emotionState === 'current' || _emotionState === 'compare') {
        const gradRed = ctx.createLinearGradient(0, margin.top, 0, margin.top + chartH);
        gradRed.addColorStop(0, hexToRgba(PC.red, 0.28));
        gradRed.addColorStop(1, hexToRgba(PC.red, 0.05));
        drawSpline(currentPoints, PC.red, gradRed, false);
      }

      if (_emotionState === 'future' || _emotionState === 'compare') {
        const gradGreen = ctx.createLinearGradient(0, margin.top, 0, margin.top + chartH);
        gradGreen.addColorStop(0, hexToRgba(PC.green, 0.32));
        gradGreen.addColorStop(1, hexToRgba(PC.green, 0.04));
        drawSpline(futurePoints, PC.green, gradGreen, false);
      }

      // Stage X Labels
      stages.forEach((stage, i) => {
        const x = margin.left + i * xStep;
        const isHovered = (hoverStage === i);

        // Hover vertical guide
        if (isHovered) {
          ctx.save();
          ctx.strokeStyle = '#D1D5DB';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(x, margin.top);
          ctx.lineTo(x, margin.top + chartH);
          ctx.stroke();
          ctx.restore();
        }

        ctx.font = isHovered ? 'bold 12px Segoe UI, sans-serif' : '600 11px Segoe UI, sans-serif';
        ctx.fillStyle = isHovered ? PC.dark : PC.grey;
        ctx.textAlign = 'center';
        ctx.fillText(stage, x, margin.top + chartH + 20);
      });

      canvas._emotionMeta = { margin, chartW, chartH, stages, currentPoints, futurePoints, currentNotes, futureNotes, xStep };
    }

    runAnimation(canvas, 700, draw);

    // Mouse hover handler
    canvas.onmousemove = (e) => {
      if (!canvas._emotionMeta) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const { margin, stages, xStep, currentNotes, futureNotes } = canvas._emotionMeta;

      let closest = -1;
      let minDist = 28;
      stages.forEach((_, i) => {
        const x = margin.left + i * xStep;
        const dist = Math.abs(mx - x);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });

      if (closest !== hoverStage) {
        hoverStage = closest;
        draw(1);
      }

      if (closest >= 0) {
        const stageName = `Stage 0${closest + 1}: ${stages[closest]}`;
        if (_emotionState === 'current') {
          showTooltip(e, stageName, currentNotes[closest], 'Current Baseline Experience');
        } else if (_emotionState === 'future') {
          showTooltip(e, stageName, futureNotes[closest], 'PetCure Target Experience');
        } else {
          showTooltip(e, stageName, `Target: ${futureNotes[closest]}`, `Baseline: ${currentNotes[closest]}`);
        }
      } else {
        hideTooltip();
      }
    };

    canvas.onmouseleave = () => {
      hoverStage = -1;
      draw(1);
      hideTooltip();
    };
  }

  // Global toggle handler called by the Journey State buttons
  window.switchEmotionDataset = function(state) {
    _emotionState = state;
    const badge = document.getElementById('emotionChartStateBadge');
    if (badge) {
      if (state === 'current') {
        badge.className = 'badge badge-danger';
        badge.textContent = 'Current State: High Friction (-2)';
      } else if (state === 'future') {
        badge.className = 'badge badge-green';
        badge.textContent = 'Future State: Streamlined Experience (+2)';
      } else {
        badge.className = 'badge badge-orange';
        badge.textContent = 'Side-by-Side Trajectory Comparison';
      }
    }
    const canvas = document.getElementById('emotionCurveChart');
    if (canvas) renderEmotionCurveChart(canvas);
  };

  /* ──────────────────────────────────────────────────────────────────
     4. RICE SCORES HORIZONTAL RANKED BAR CHART (Section 14)
     ────────────────────────────────────────────────────────────────── */
  const RICE_STATIC = [
    { name: 'Health Records (EHR)',   score: 480, reach: '8,000', impact: '3.0 (Massive)', conf: '100%', effort: '5 Mo', tier: 'P0 Must-Have' },
    { name: 'Automated Reminders',    score: 373, reach: '7,000', impact: '2.0 (High)',    conf: '80%',  effort: '3 Mo', tier: 'P0 Must-Have' },
    { name: 'Vet Discovery & Booking',score: 140, reach: '3,500', impact: '2.0 (High)',    conf: '80%',  effort: '4 Mo', tier: 'P1 Fast-Follow' },
    { name: 'Diet & OTC Commerce',    score: 70,  reach: '2,000', impact: '1.75 (Med)',    conf: '60%',  effort: '3 Mo', tier: 'P2 Future Scope' },
    { name: 'Teleconsultation Video', score: 37.5,reach: '1,500', impact: '2.0 (High)',    conf: '50%',  effort: '4 Mo', tier: 'P2 Future Scope' },
  ];

  function renderRiceScoresChart(canvas) {
    if (!canvas) return;

    let hoverIdx = -1;

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const margin = { top: 20, right: 65, bottom: 35, left: 165 };
      const chartW = width - margin.left - margin.right;
      const chartH = height - margin.top - margin.bottom;

      const maxScore = 500;
      const steps = 5; // 0, 100, 200, 300, 400, 500

      // Vertical Grid Lines
      ctx.strokeStyle = PC.greyLight;
      ctx.lineWidth = 1;
      ctx.fillStyle = PC.grey;
      ctx.font = '10.5px Segoe UI, sans-serif';
      ctx.textAlign = 'center';

      for (let i = 0; i <= steps; i++) {
        const val = i * 100;
        const x = margin.left + (val / maxScore) * chartW;
        ctx.beginPath();
        ctx.moveTo(x, margin.top);
        ctx.lineTo(x, margin.top + chartH);
        ctx.stroke();
        ctx.fillText(val.toString(), x, margin.top + chartH + 16);
      }

      // X Axis Title
      ctx.fillText('RICE Score = (Reach × Impact × Confidence) / Effort', margin.left + chartW / 2, margin.top + chartH + 30);

      // Bars
      const rowH = chartH / RICE_STATIC.length;
      const barH = Math.min(rowH * 0.58, 22);

      RICE_STATIC.forEach((d, i) => {
        const y = margin.top + i * rowH + (rowH - barH) / 2;
        const barW = (d.score / maxScore) * chartW * animProgress;
        const isHovered = (hoverIdx === i);

        // Feature Label (Left)
        ctx.font = isHovered ? 'bold 12px Segoe UI, sans-serif' : '600 11.5px Segoe UI, sans-serif';
        ctx.fillStyle = isHovered ? PC.orange : PC.dark;
        ctx.textAlign = 'right';
        ctx.fillText(d.name, margin.left - 12, y + barH / 2);

        // Bar Gradient
        const grad = ctx.createLinearGradient(margin.left, 0, margin.left + barW, 0);
        if (i === 0) {
          grad.addColorStop(0, '#FF8A24');
          grad.addColorStop(1, '#FF7500');
        } else if (i === 1) {
          grad.addColorStop(0, '#FF9E4A');
          grad.addColorStop(1, '#FF8A24');
        } else {
          grad.addColorStop(0, '#FFB36B');
          grad.addColorStop(1, '#FF9E4A');
        }

        ctx.save();
        if (isHovered) {
          ctx.shadowColor = hexToRgba(PC.orange, 0.35);
          ctx.shadowBlur = 10;
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(margin.left, y, barW, barH, [0, 6, 6, 0]);
        ctx.fill();

        ctx.strokeStyle = PC.orange;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();
        ctx.restore();

        // Value Badge on right of bar
        if (animProgress > 0.4) {
          ctx.font = 'bold 12px Segoe UI, sans-serif';
          ctx.fillStyle = i === 0 ? PC.orange : PC.dark;
          ctx.textAlign = 'left';
          ctx.fillText(d.score.toString(), margin.left + barW + 8, y + barH / 2);
        }
      });

      canvas._riceScoresMeta = { margin, chartW, chartH, rowH, barH, RICE_STATIC };
    }

    runAnimation(canvas, 750, draw);

    canvas.onmousemove = (e) => {
      if (!canvas._riceScoresMeta) return;
      const rect = canvas.getBoundingClientRect();
      const my = e.clientY - rect.top;
      const { margin, rowH, RICE_STATIC } = canvas._riceScoresMeta;

      let found = -1;
      RICE_STATIC.forEach((_, i) => {
        const yTop = margin.top + i * rowH;
        if (my >= yTop && my <= yTop + rowH) found = i;
      });

      if (found !== hoverIdx) {
        hoverIdx = found;
        draw(1);
      }

      if (found >= 0) {
        const item = RICE_STATIC[found];
        showTooltip(
          e,
          item.name,
          `Score: ${item.score} (${item.tier})`,
          `Reach: ${item.reach} · Impact: ${item.impact} · Conf: ${item.conf} · Effort: ${item.effort}`
        );
      } else {
        hideTooltip();
      }
    };

    canvas.onmouseleave = () => {
      hoverIdx = -1;
      draw(1);
      hideTooltip();
    };
  }

  /* ──────────────────────────────────────────────────────────────────
     5. DYNAMIC RICE CALCULATOR CHART (Section 14)
     ────────────────────────────────────────────────────────────────── */
  let _currentRiceFeatures = RICE_STATIC;

  function renderRiceCalculatorChart(canvas, features) {
    if (!canvas) return;
    const list = features || _currentRiceFeatures;
    _currentRiceFeatures = list;

    // Sort descending by score
    const sorted = [...list].sort((a, b) => b.score - a.score);
    const maxScore = Math.max(500, ...sorted.map(s => s.score * 1.15));

    const { ctx, width, height } = setupCanvas(canvas);
    ctx.clearRect(0, 0, width, height);

    const margin = { top: 20, right: 65, bottom: 35, left: 165 };
    const chartW = width - margin.left - margin.right;
    const chartH = height - margin.top - margin.bottom;

    // Grid lines
    const steps = 5;
    ctx.strokeStyle = PC.greyLight;
    ctx.lineWidth = 1;
    ctx.fillStyle = PC.grey;
    ctx.font = '10.5px Segoe UI, sans-serif';
    ctx.textAlign = 'center';

    for (let i = 0; i <= steps; i++) {
      const val = Math.round((maxScore / steps) * i);
      const x = margin.left + (i / steps) * chartW;
      ctx.beginPath();
      ctx.moveTo(x, margin.top);
      ctx.lineTo(x, margin.top + chartH);
      ctx.stroke();
      ctx.fillText(val.toString(), x, margin.top + chartH + 16);
    }
    ctx.fillText('Dynamic Calculated RICE Score', margin.left + chartW / 2, margin.top + chartH + 30);

    // Bars
    const rowH = chartH / sorted.length;
    const barH = Math.min(rowH * 0.58, 22);

    sorted.forEach((d, i) => {
      const y = margin.top + i * rowH + (rowH - barH) / 2;
      const barW = Math.max((d.score / maxScore) * chartW, 4);
      const isCustom = d.name.includes('Custom') || d.isCustom;

      // Label
      ctx.font = isCustom ? 'bold 12px Segoe UI, sans-serif' : '600 11.5px Segoe UI, sans-serif';
      ctx.fillStyle = isCustom ? PC.green : PC.dark;
      ctx.textAlign = 'right';
      ctx.fillText(d.name, margin.left - 12, y + barH / 2);

      // Gradient
      const grad = ctx.createLinearGradient(margin.left, 0, margin.left + barW, 0);
      if (isCustom) {
        grad.addColorStop(0, '#259B69');
        grad.addColorStop(1, '#5EC99A');
      } else {
        grad.addColorStop(0, '#FF8A24');
        grad.addColorStop(1, '#FFB36B');
      }

      ctx.save();
      if (isCustom) {
        ctx.shadowColor = hexToRgba(PC.green, 0.4);
        ctx.shadowBlur = 10;
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(margin.left, y, barW, barH, [0, 6, 6, 0]);
      ctx.fill();

      ctx.strokeStyle = isCustom ? PC.green : PC.orange;
      ctx.lineWidth = isCustom ? 2 : 1;
      ctx.stroke();
      ctx.restore();

      // Value badge
      ctx.font = 'bold 12px Segoe UI, sans-serif';
      ctx.fillStyle = isCustom ? PC.green : PC.dark;
      ctx.textAlign = 'left';
      ctx.fillText(d.score.toFixed(1), margin.left + barW + 8, y + barH / 2);
    });
  }

  // Public wrapper for calculator sliders
  window.updateRiceChart = function(features) {
    const canvas = document.getElementById('riceCalculatorChart');
    if (canvas) renderRiceCalculatorChart(canvas, features);
  };

  /* ──────────────────────────────────────────────────────────────────
     6. USABILITY BENCHMARK RADAR / SPIDER CHART (Section 22)
     ────────────────────────────────────────────────────────────────── */
  function renderUsabilityChart(canvas) {
    if (!canvas) return;

    const dimensions = [
      { name: 'Task Completion', target: 92, baseline: 70 },
      { name: 'Time on Task',    target: 78, baseline: 60 },
      { name: 'Error Prevention',target: 85, baseline: 65 },
      { name: 'Zero-Abandonment',target: 80, baseline: 62 },
      { name: 'SUS Score',       target: 88, baseline: 68 }
    ];

    let hoverVert = -1;

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 + 10;
      const maxR = Math.min(width, height) * 0.36;
      const numAxes = dimensions.length;
      const angleStep = (Math.PI * 2) / numAxes;

      // Draw 5 Concentric Pentagon Rings (20%, 40%, 60%, 80%, 100%)
      const rings = [0.2, 0.4, 0.6, 0.8, 1.0];
      rings.forEach((ratio, rIdx) => {
        const r = maxR * ratio;
        ctx.beginPath();
        for (let i = 0; i < numAxes; i++) {
          const angle = -Math.PI / 2 + i * angleStep;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = PC.greyLight;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Ring percentage text
        ctx.font = '9.5px Segoe UI, sans-serif';
        ctx.fillStyle = PC.grey;
        ctx.textAlign = 'center';
        ctx.fillText(Math.round(ratio * 100) + '%', cx, cy - r + 3);
      });

      // Draw Radial Spoke Lines & Dimension Labels
      dimensions.forEach((dim, i) => {
        const angle = -Math.PI / 2 + i * angleStep;
        const xEnd = cx + maxR * Math.cos(angle);
        const yEnd = cy + maxR * Math.sin(angle);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(xEnd, yEnd);
        ctx.strokeStyle = PC.greyLight;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Label positioning
        const isHovered = (hoverVert === i);
        const labelR = maxR + 24;
        const lx = cx + labelR * Math.cos(angle);
        const ly = cy + labelR * Math.sin(angle);

        ctx.save();
        ctx.font = isHovered ? 'bold 12px Segoe UI, sans-serif' : '600 11px Segoe UI, sans-serif';
        ctx.fillStyle = isHovered ? PC.orange : PC.dark;
        ctx.textAlign = 'center';

        // Adjust alignment for side vertices
        if (Math.abs(Math.cos(angle)) > 0.3) {
          ctx.textAlign = Math.cos(angle) > 0 ? 'left' : 'right';
        }
        ctx.fillText(dim.name, lx, ly - 6);

        ctx.font = 'bold 10.5px Segoe UI, sans-serif';
        ctx.fillStyle = isHovered ? PC.orange : PC.green;
        ctx.fillText(`${dim.target}% (vs ${dim.baseline}%)`, lx, ly + 8);
        ctx.restore();
      });

      // Helper: Draw Radar Polygon
      function drawRadarPolygon(key, strokeColor, fillColor, isDashed = false) {
        ctx.beginPath();
        const coords = [];
        dimensions.forEach((dim, i) => {
          const val = dim[key];
          const r = maxR * (val / 100) * animProgress;
          const angle = -Math.PI / 2 + i * angleStep;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          coords.push({ x, y, val });
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();

        // Fill
        ctx.save();
        ctx.fillStyle = fillColor;
        ctx.fill();

        // Stroke
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2.5;
        if (isDashed) ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Vertices dots
        coords.forEach((c, idx) => {
          const isVHovered = (hoverVert === idx);
          ctx.fillStyle = strokeColor;
          ctx.strokeStyle = PC.white;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(c.x, c.y, isVHovered ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();

        return coords;
      }

      // Draw Baseline Polygon (Industry Average)
      drawRadarPolygon('baseline', PC.green, hexToRgba(PC.green, 0.12), true);

      // Draw Proposed Target Polygon (PetCure)
      const gradTarget = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
      gradTarget.addColorStop(0, hexToRgba(PC.orange, 0.35));
      gradTarget.addColorStop(1, hexToRgba(PC.orange, 0.15));
      const targetCoords = drawRadarPolygon('target', PC.orange, gradTarget, false);

      // Top Legend
      ctx.font = '600 11.5px Segoe UI, sans-serif';
      ctx.textAlign = 'left';

      // Target pill
      ctx.fillStyle = PC.orange;
      ctx.beginPath();
      ctx.roundRect(width / 2 - 145, 12, 12, 12, 3);
      ctx.fill();
      ctx.fillStyle = PC.dark;
      ctx.fillText('Proposed Target (Avg 84.6%)', width / 2 - 126, 18);

      // Baseline pill
      ctx.fillStyle = PC.green;
      ctx.beginPath();
      ctx.roundRect(width / 2 + 55, 12, 12, 12, 3);
      ctx.fill();
      ctx.fillStyle = PC.dark;
      ctx.fillText('Industry Baseline (Avg 65.0%)', width / 2 + 74, 18);

      canvas._radarMeta = { cx, cy, maxR, dimensions, targetCoords };
    }

    runAnimation(canvas, 800, draw);

    canvas.onmousemove = (e) => {
      if (!canvas._radarMeta) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const { targetCoords, dimensions } = canvas._radarMeta;

      let found = -1;
      targetCoords.forEach((c, i) => {
        const dist = Math.hypot(mx - c.x, my - c.y);
        if (dist < 22) found = i;
      });

      if (found !== hoverVert) {
        hoverVert = found;
        draw(1);
      }

      if (found >= 0) {
        const item = dimensions[found];
        showTooltip(
          e,
          item.name,
          `Target: ${item.target}% (Industry: ${item.baseline}%)`,
          `+${(item.target - item.baseline).toFixed(0)}% Lift over unguided mobile care flows`
        );
      } else {
        hideTooltip();
      }
    };

    canvas.onmouseleave = () => {
      hoverVert = -1;
      draw(1);
      hideTooltip();
    };
  }

  /* ──────────────────────────────────────────────────────────────────
     7. KPI TREND LINE & AREA CHART (Section 26)
     ────────────────────────────────────────────────────────────────── */
  function renderKpiTrendChart(canvas) {
    if (!canvas) return;

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const activePets = [4.2, 7.8, 13.5, 21.4, 31.0, 44.6]; // Left axis (thousands)
    const records    = [1.8, 4.1, 8.9, 16.2, 25.7, 38.0];  // Left axis (thousands)
    const reminders  = [52,  58,  63,  69,   74,   79];    // Right axis (%)

    let hoverIdx = -1;

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const margin = { top: 40, right: 55, bottom: 45, left: 55 };
      const chartW = width - margin.left - margin.right;
      const chartH = height - margin.top - margin.bottom;

      // Left axis: 0 to 50k
      const maxLeft = 50;
      const leftSteps = 5;

      // Right axis: 40% to 100%
      const minRight = 40;
      const maxRight = 100;

      // Grid lines
      ctx.strokeStyle = PC.greyLight;
      ctx.lineWidth = 1;
      ctx.fillStyle = PC.grey;
      ctx.font = '10.5px Segoe UI, sans-serif';

      for (let i = 0; i <= leftSteps; i++) {
        const y = margin.top + chartH - (i / leftSteps) * chartH;
        ctx.beginPath();
        ctx.moveTo(margin.left, y);
        ctx.lineTo(margin.left + chartW, y);
        ctx.stroke();

        // Left label
        ctx.textAlign = 'right';
        ctx.fillText((i * 10) + 'k', margin.left - 8, y);

        // Right label
        const pctVal = minRight + (i / leftSteps) * (maxRight - minRight);
        ctx.textAlign = 'left';
        ctx.fillText(Math.round(pctVal) + '%', margin.left + chartW + 8, y);
      }

      // X Scale
      const xStep = chartW / (months.length - 1);
      function getX(i) { return margin.left + i * xStep; }
      function getYLeft(val) { return margin.top + chartH - (val / maxLeft) * chartH; }
      function getYRight(pct) { return margin.top + chartH - ((pct - minRight) / (maxRight - minRight)) * chartH; }

      // Points
      const petsPts = activePets.map((v, i) => ({
        x: getX(i),
        y: margin.top + chartH - (getYLeft(0) - getYLeft(v)) * animProgress,
        val: v
      }));

      const recsPts = records.map((v, i) => ({
        x: getX(i),
        y: margin.top + chartH - (getYLeft(0) - getYLeft(v)) * animProgress,
        val: v
      }));

      const remsPts = reminders.map((v, i) => ({
        x: getX(i),
        y: margin.top + chartH - (getYRight(minRight) - getYRight(v)) * animProgress,
        val: v
      }));

      // Helper: Draw Line with Area Gradient
      function drawAreaLine(pts, color, hasArea = true, isDashed = false) {
        if (pts.length < 2) return;

        // Path
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = i > 0 ? pts[i - 1] : pts[i];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = i < pts.length - 2 ? pts[i + 2] : p2;
          const cp = getControlPoints(p0, p1, p2);
          const cpNext = getControlPoints(p1, p2, p3);
          ctx.bezierCurveTo(cp.cp2.x, cp.cp2.y, cpNext.cp1.x, cpNext.cp1.y, p2.x, p2.y);
        }

        // Fill area
        if (hasArea) {
          ctx.save();
          const areaPath = new Path2D();
          areaPath.moveTo(pts[0].x, margin.top + chartH);
          areaPath.lineTo(pts[0].x, pts[0].y);
          for (let i = 0; i < pts.length - 1; i++) {
            const p0 = i > 0 ? pts[i - 1] : pts[i];
            const p1 = pts[i];
            const p2 = pts[i + 1];
            const p3 = i < pts.length - 2 ? pts[i + 2] : p2;
            const cp = getControlPoints(p0, p1, p2);
            const cpNext = getControlPoints(p1, p2, p3);
            areaPath.bezierCurveTo(cp.cp2.x, cp.cp2.y, cpNext.cp1.x, cpNext.cp1.y, p2.x, p2.y);
          }
          areaPath.lineTo(pts[pts.length - 1].x, margin.top + chartH);
          areaPath.closePath();

          const grad = ctx.createLinearGradient(0, margin.top, 0, margin.top + chartH);
          grad.addColorStop(0, hexToRgba(color, 0.22));
          grad.addColorStop(1, hexToRgba(color, 0.02));
          ctx.fillStyle = grad;
          ctx.fill(areaPath);
          ctx.restore();
        }

        // Stroke
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        if (isDashed) ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Dots
        pts.forEach((p, idx) => {
          const isPtHovered = (hoverIdx === idx);
          ctx.fillStyle = color;
          ctx.strokeStyle = PC.white;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isPtHovered ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
      }

      // Draw Series
      drawAreaLine(petsPts, PC.orange, true);
      drawAreaLine(recsPts, PC.green, true);
      drawAreaLine(remsPts, PC.orangeLight, false, true);

      // X Axis Month Labels & Hover Line
      months.forEach((m, i) => {
        const x = getX(i);
        const isHovered = (hoverIdx === i);

        if (isHovered) {
          ctx.save();
          ctx.strokeStyle = '#D1D5DB';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(x, margin.top);
          ctx.lineTo(x, margin.top + chartH);
          ctx.stroke();
          ctx.restore();
        }

        ctx.font = isHovered ? 'bold 12px Segoe UI, sans-serif' : '600 11.5px Segoe UI, sans-serif';
        ctx.fillStyle = isHovered ? PC.dark : PC.grey;
        ctx.textAlign = 'center';
        ctx.fillText(m, x, margin.top + chartH + 20);
      });

      // Top Legend
      ctx.font = '600 11px Segoe UI, sans-serif';
      ctx.textAlign = 'left';

      // Active Pets
      ctx.fillStyle = PC.orange;
      ctx.beginPath();
      ctx.arc(margin.left + 10, 16, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PC.dark;
      ctx.fillText('Active Pets (k)', margin.left + 20, 17);

      // Health Records
      ctx.fillStyle = PC.green;
      ctx.beginPath();
      ctx.arc(margin.left + 125, 16, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PC.dark;
      ctx.fillText('Health Records (k)', margin.left + 135, 17);

      // Reminder Completion
      ctx.fillStyle = PC.orangeLight;
      ctx.beginPath();
      ctx.arc(margin.left + 260, 16, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PC.dark;
      ctx.fillText('Reminder Completion (%)', margin.left + 270, 17);

      canvas._kpiMeta = { margin, chartW, chartH, months, xStep, activePets, records, reminders };
    }

    runAnimation(canvas, 750, draw);

    canvas.onmousemove = (e) => {
      if (!canvas._kpiMeta) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const { margin, months, xStep, activePets, records, reminders } = canvas._kpiMeta;

      let closest = -1;
      let minDist = 30;
      months.forEach((_, i) => {
        const x = margin.left + i * xStep;
        const dist = Math.abs(mx - x);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });

      if (closest !== hoverIdx) {
        hoverIdx = closest;
        draw(1);
      }

      if (closest >= 0) {
        showTooltip(
          e,
          `Month ${closest + 1}: ${months[closest]}`,
          `Active Pets: ${activePets[closest]}k · Records: ${records[closest]}k`,
          `Medication Reminder Completion: ${reminders[closest]}%`
        );
      } else {
        hideTooltip();
      }
    };

    canvas.onmouseleave = () => {
      hoverIdx = -1;
      draw(1);
      hideTooltip();
    };
  }

  /* ──────────────────────────────────────────────────────────────────
     8. AARRR PIRATE FUNNEL CONVERSION CHART (Section 26)
     ────────────────────────────────────────────────────────────────── */
  function renderRetentionFunnelChart(canvas) {
    if (!canvas) return;

    const stages = [
      { name: 'Acquisition', pct: 100, desc: 'App Installs & Sign-ups', color: '#FF8A24', drop: null },
      { name: 'Activation',  pct: 68,  desc: 'First Pet Profile Created', color: '#FF9E4A', drop: '-32% Drop' },
      { name: 'Engagement',  pct: 45,  desc: 'Monthly Vitals & Weight Log', color: '#FFB36B', drop: '-34% Drop' },
      { name: 'Retention',   pct: 32,  desc: '90-Day Continuous Routine', color: '#259B69', drop: '-29% Drop' },
      { name: 'Revenue',     pct: 18,  desc: 'Teleconsult / Rx Re-orders', color: '#1E7E53', drop: '-44% Drop' },
    ];

    let hoverIdx = -1;

    function draw(animProgress) {
      const { ctx, width, height } = setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const margin = { top: 15, right: 90, bottom: 25, left: 110 };
      const chartW = width - margin.left - margin.right;
      const chartH = height - margin.top - margin.bottom;

      const rowH = chartH / stages.length;
      const barH = Math.min(rowH * 0.65, 24);

      stages.forEach((st, i) => {
        const y = margin.top + i * rowH + (rowH - barH) / 2;
        const barW = (st.pct / 100) * chartW * animProgress;
        const isHovered = (hoverIdx === i);

        // Stage Label (Left)
        ctx.font = isHovered ? 'bold 12px Segoe UI, sans-serif' : '600 11.5px Segoe UI, sans-serif';
        ctx.fillStyle = isHovered ? PC.orange : PC.dark;
        ctx.textAlign = 'right';
        ctx.fillText(st.name, margin.left - 12, y + barH / 2);

        // Bar Gradient
        const grad = ctx.createLinearGradient(margin.left, 0, margin.left + barW, 0);
        grad.addColorStop(0, st.color);
        grad.addColorStop(1, hexToRgba(st.color, 0.75));

        ctx.save();
        if (isHovered) {
          ctx.shadowColor = hexToRgba(st.color, 0.4);
          ctx.shadowBlur = 10;
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(margin.left, y, barW, barH, [0, 6, 6, 0]);
        ctx.fill();

        ctx.strokeStyle = st.color;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();
        ctx.restore();

        // Percentage Value Pill
        if (animProgress > 0.4) {
          ctx.font = 'bold 12.5px Segoe UI, sans-serif';
          ctx.fillStyle = st.color;
          ctx.textAlign = 'left';
          ctx.fillText(st.pct + '%', margin.left + barW + 8, y + barH / 2);

          // Step Drop pill
          if (st.drop) {
            ctx.font = '600 9.5px Segoe UI, sans-serif';
            ctx.fillStyle = PC.grey;
            ctx.fillText(st.drop, margin.left + barW + 48, y + barH / 2);
          }
        }
      });

      canvas._funnelMeta = { margin, chartW, chartH, rowH, stages };
    }

    runAnimation(canvas, 750, draw);

    canvas.onmousemove = (e) => {
      if (!canvas._funnelMeta) return;
      const rect = canvas.getBoundingClientRect();
      const my = e.clientY - rect.top;
      const { margin, rowH, stages } = canvas._funnelMeta;

      let found = -1;
      stages.forEach((_, i) => {
        const yTop = margin.top + i * rowH;
        if (my >= yTop && my <= yTop + rowH) found = i;
      });

      if (found !== hoverIdx) {
        hoverIdx = found;
        draw(1);
      }

      if (found >= 0) {
        const item = stages[found];
        showTooltip(
          e,
          `Stage 0${found + 1}: ${item.name}`,
          `Conversion: ${item.pct}% of cohort`,
          `${item.desc} ${item.drop ? '· ' + item.drop : ''}`
        );
      } else {
        hideTooltip();
      }
    };

    canvas.onmouseleave = () => {
      hoverIdx = -1;
      draw(1);
      hideTooltip();
    };
  }

  /* ──────────────────────────────────────────────────────────────────
     OBSERVER & RESIZE ORCHESTRATION
     ────────────────────────────────────────────────────────────────── */
  const _renderedCharts = new Set();

  function triggerChartRender(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
      fn(el);
      _renderedCharts.add(id);
    } catch (err) {
      console.warn('[PetCureCharts] Error rendering ' + id, err);
    }
  }

  function initCharts() {
    const chartMap = {
      petPopulationChart:     renderPetPopulationChart,
      marketOpportunityChart: renderMarketOpportunityChart,
      emotionCurveChart:      renderEmotionCurveChart,
      riceScoresChart:        renderRiceScoresChart,
      riceCalculatorChart:    renderRiceCalculatorChart,
      usabilityChart:         renderUsabilityChart,
      kpiTrendChart:          renderKpiTrendChart,
      retentionFunnelChart:   renderRetentionFunnelChart
    };

    // Render all 8 charts immediately so they are crisp, loaded, and visible
    Object.entries(chartMap).forEach(([id, fn]) => {
      triggerChartRender(id, fn);
    });

    // Responsive window resize observer
    window.addEventListener('resize', () => {
      clearTimeout(window._pResizeTimer);
      window._pResizeTimer = setTimeout(() => {
        Object.entries(chartMap).forEach(([id, fn]) => {
          const el = document.getElementById(id);
          if (fn && el) fn(el);
        });
      }, 150);
    });
  }

  return {
    PC,
    initCharts,
    renderPetPopulationChart,
    renderMarketOpportunityChart,
    renderEmotionCurveChart,
    renderRiceScoresChart,
    renderRiceCalculatorChart,
    renderUsabilityChart,
    renderKpiTrendChart,
    renderRetentionFunnelChart
  };
})();

// Expose globally
window.PetCureCharts = PetCureCharts;
window.initCharts = PetCureCharts.initCharts;

/* ──────────────────────────────────────────────────────────────────────────
   INTERACTIVE UX & CASE STUDY WIDGETS
   ────────────────────────────────────────────────────────────────────────── */

function initAnimatedCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length === 0) return;

  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-counter'));
        const suffix = el.getAttribute('data-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const duration = 1800; // ms
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out quad
          const ease = 1 - (1 - progress) * (1 - progress);
          const current = (ease * target).toFixed(decimals);
          el.textContent = `${current}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = `${target.toFixed(decimals)}${suffix}`;
          }
        }

        requestAnimationFrame(update);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(c => countObserver.observe(c));
}

/**
 * 3. PERSONA SWITCHER
 */
function initPersonaSwitcher() {
  const tabBtns = document.querySelectorAll('.persona-tab-btn');
  const personaCards = document.querySelectorAll('.persona-card-full');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-persona');
      tabBtns.forEach(b => b.classList.remove('active'));
      personaCards.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetCard = document.getElementById(targetId);
      if (targetCard) targetCard.classList.add('active');
    });
  });
}

/**
 * 4. CUSTOMER JOURNEY TOGGLE
 */
function initJourneyToggle() {
  const toggleBtns = document.querySelectorAll('.journey-toggle-btn[data-journey-state]');
  const currentRows = document.querySelectorAll('.journey-state-current');
  const futureRows = document.querySelectorAll('.journey-state-future');

  if (toggleBtns.length === 0) return;

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const state = btn.getAttribute('data-journey-state');
      if (!state) return;
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (state === 'future') {
        currentRows.forEach(r => r.style.display = 'none');
        futureRows.forEach(r => r.style.display = '');
      } else if (state === 'compare') {
        currentRows.forEach(r => r.style.display = '');
        futureRows.forEach(r => r.style.display = '');
      } else {
        currentRows.forEach(r => r.style.display = '');
        futureRows.forEach(r => r.style.display = 'none');
      }

      // Update Chart.js emotion curve if loaded
      if (typeof window.switchEmotionDataset === 'function') {
        window.switchEmotionDataset(state);
      }
    });
  });
}

/**
 * 5. ACCORDIONS (PRD & Research Questions)
 */
function initAccordions() {
  const triggers = document.querySelectorAll('.accordion-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');

      // Optional: close siblings if grouped
      const group = item.closest('.accordion-group');
      if (group && group.hasAttribute('data-single-open')) {
        group.querySelectorAll('.accordion-item').forEach(sibling => {
          if (sibling !== item) sibling.classList.remove('is-open');
        });
      }

      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', !isOpen);
    });
  });
}

/**
 * 6. INTERACTIVE RICE CALCULATOR
 */
function initRiceCalculator() {
  const reachInput = document.getElementById('riceReach');
  const impactInput = document.getElementById('riceImpact');
  const confidenceInput = document.getElementById('riceConfidence');
  const effortInput = document.getElementById('riceEffort');
  const scoreDisplay = document.getElementById('riceScoreDisplay');

  const reachVal = document.getElementById('riceReachVal');
  const impactVal = document.getElementById('riceImpactVal');
  const confidenceVal = document.getElementById('riceConfidenceVal');
  const effortVal = document.getElementById('riceEffortVal');

  if (!reachInput || !scoreDisplay) return;

  function calculate() {
    const reach = parseFloat(reachInput.value) || 0;
    const impact = parseFloat(impactInput.value) || 1;
    const confidence = parseFloat(confidenceInput.value) || 50;
    const effort = parseFloat(effortInput.value) || 1;

    // Display values
    if (reachVal) reachVal.textContent = reach.toLocaleString();
    if (impactVal) {
      const impactLabels = { '3': 'Massive (3x)', '2': 'High (2x)', '1': 'Medium (1x)', '0.5': 'Low (0.5x)' };
      impactVal.textContent = impactLabels[impactInput.value] || `${impact}x`;
    }
    if (confidenceVal) confidenceVal.textContent = `${confidence}%`;
    if (effortVal) effortVal.textContent = `${effort} Person-mo`;

    // Formula: RICE = (Reach * Impact * Confidence/100) / Effort
    const score = effort > 0 ? Math.round((reach * impact * (confidence / 100)) / effort) : 0;
    scoreDisplay.textContent = score.toLocaleString();

    // Hook to Chart.js update if available
    if (typeof window.updateRiceCalculatorChart === 'function') {
      window.updateRiceCalculatorChart(score);
    }
  }

  [reachInput, impactInput, confidenceInput, effortInput].forEach(inp => {
    if (inp) inp.addEventListener('input', calculate);
  });

  calculate();
}

/**
 * 7. USER FLOW SELECTOR
 */
function initFlowSelector() {
  const tabBtns = document.querySelectorAll('.flow-tab-btn');
  const flowPanes = document.querySelectorAll('.flow-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const flowId = btn.getAttribute('data-flow');
      tabBtns.forEach(b => b.classList.remove('active'));
      flowPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(flowId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

/**
 * 8. WIREFRAME TABS
 */
function initWireframeTabs() {
  const tabs = document.querySelectorAll('.screen-tab-btn[data-screen]');
  const screens = document.querySelectorAll('.wireframe-screen-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-screen');
      if (!target) return;
      tabs.forEach(t => t.classList.remove('active'));
      screens.forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
      });

      tab.classList.add('active');
      const pane = document.getElementById(target);
      if (pane) {
        pane.classList.add('active');
        pane.style.display = 'block';
      }
    });
  });
}

/**
 * 9. HIGH-FIDELITY MOCKUP CAROUSEL (20 Screens)
 */
function initMockupCarousel() {
  const prevBtn = document.getElementById('mockupPrev');
  const nextBtn = document.getElementById('mockupNext');
  const screenTitle = document.getElementById('mockupScreenTitle');
  const screenCategory = document.getElementById('mockupScreenCategory');
  const screenDesc = document.getElementById('mockupScreenDesc');
  const screenNumber = document.getElementById('mockupScreenNumber');
  const phoneContent = document.getElementById('phoneMockupBody');

  if (!phoneContent || !prevBtn || !nextBtn) return;

  const screensData = [
    { id: 1, title: 'Welcome & Splash', category: 'Onboarding', desc: 'Warm brand introduction highlighting unified pet healthcare companion concept.' },
    { id: 2, title: 'Sign In / Secure Auth', category: 'Authentication', desc: 'Fast, secure login with OTP verification and biometric support.' },
    { id: 3, title: 'Sign Up / Pet Parent Setup', category: 'Authentication', desc: 'Minimal user profile configuration with multi-pet capability setup.' },
    { id: 4, title: 'Home Dashboard', category: 'Home', desc: 'Primary hub: pet switch bar, upcoming vaccinations, urgent alerts, and rapid actions.' },
    { id: 5, title: 'Pet Profile Overview', category: 'Pet Profile', desc: 'Comprehensive medical summary: breed, age, weight, microchip ID, and allergy tags.' },
    { id: 6, title: 'Add New Pet Flow', category: 'Pet Profile', desc: 'Guided multi-step wizard supporting dogs, cats, rabbits, birds, and aquatic pets.' },
    { id: 7, title: 'Health Records Hub', category: 'Healthcare', desc: 'Categorized repository for diagnostic reports, prescriptions, surgeries, and vet notes.' },
    { id: 8, title: 'Add Diagnostic Record', category: 'Healthcare', desc: 'Camera/PDF upload with OCR auto-extraction of clinic name, date, and doctor note.' },
    { id: 9, title: 'Vaccination Timeline', category: 'Healthcare', desc: 'Visual milestone roadmap showing completed and impending core/non-core vaccines.' },
    { id: 10, title: 'Smart Reminders Dashboard', category: 'Preventive Care', desc: 'Active calendar of deworming, flea treatments, daily meds, and grooming routines.' },
    { id: 11, title: 'Create Smart Reminder', category: 'Preventive Care', desc: 'Flexible recurring cadence selector with veterinary protocol auto-suggestions.' },
    { id: 12, title: 'Veterinary Directory', category: 'Veterinary', desc: 'Geo-located clinic finder with emergency filter, verified credentials, and distance.' },
    { id: 13, title: 'Doctor / Clinic Profile', category: 'Veterinary', desc: 'Doctor qualifications, client ratings, consultation fees, and available slots.' },
    { id: 14, title: 'Appointment Booking', category: 'Veterinary', desc: 'Instant slot selection, reason for visit picker, and automated medical record sharing.' },
    { id: 15, title: 'Healthcare Marketplace', category: 'Commerce', desc: 'Prescription diets, vetted supplements, and preventive dental & grooming care.' },
    { id: 16, title: 'Product Detail & Diet Facts', category: 'Commerce', desc: 'Ingredient analysis, vet verification badge, and pet-weight dosage guidance.' },
    { id: 17, title: 'Shopping Cart', category: 'Commerce', desc: 'Subscribed refills with auto-delivery frequency and pet-specific discounts.' },
    { id: 18, title: 'Secure Checkout', category: 'Commerce', desc: 'Unified payment via Cards, UPI, and digital wallets with delivery tracking.' },
    { id: 19, title: 'Order History & Auto-Refills', category: 'Commerce', desc: 'One-click refill ordering for continuous chronic disease management.' },
    { id: 20, title: 'User Account & Multi-Pet Settings', category: 'Profile', desc: 'Emergency contacts, shared family access, data export (PDF), and privacy controls.' }
  ];

  let currentIndex = 3; // Default to Home Dashboard
  const screenPillBtns = document.querySelectorAll('.screen-pill-btn');

  function renderScreen(index) {
    const s = screensData[index];
    if (screenTitle) screenTitle.textContent = s.title;
    if (screenCategory) screenCategory.textContent = s.category;
    if (screenDesc) screenDesc.textContent = s.desc;
    if (screenNumber) screenNumber.textContent = `${index + 1} / ${screensData.length}`;

    // Update interactive screen pills
    screenPillBtns.forEach(btn => {
      const idx = parseInt(btn.getAttribute('data-screen-index'), 10);
      btn.classList.toggle('active', idx === index);
    });

    // Render realistic UI mock inside smartphone
    renderPhoneScreenMarkup(phoneContent, s);
  }

  // Click on any screen pill to directly jump
  screenPillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-screen-index'), 10);
      if (!isNaN(idx)) {
        currentIndex = idx;
        renderScreen(currentIndex);
      }
    });
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + screensData.length) % screensData.length;
    renderScreen(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % screensData.length;
    renderScreen(currentIndex);
  });

  renderScreen(currentIndex);
}

function renderPhoneScreenMarkup(container, screen) {
  let contentHtml = '';

  switch (screen.id) {
    case 1: // Welcome & Splash
      contentHtml = `
        <img src="./uploads/images/mxkqkysh-pet-splash_screen.jpg" alt="Welcome Splash" style="width:100%; border-radius:12px;" />
      `;
      break;

    case 2: // Secure Auth
      contentHtml = `
        <img src="./uploads/images/mxkqkysh-pet-splash_screen.jpg" alt="Welcome Splash" style="width:100%; border-radius:12px;" />
      `;
      break;

    case 3: // Parent Setup
      contentHtml = `
        <div style="padding:0.5rem 0;">
          <div style="font-weight:800; font-size:1.15rem; color:#202020; margin-bottom:0.35rem;">Pet Parent Setup</div>
          <div style="font-size:0.775rem; color:#666; margin-bottom:1rem;">Tell us about your furry family members.</div>
          <div style="font-size:0.75rem; font-weight:700; margin-bottom:0.5rem;">Select Your Pet Types:</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-bottom:1rem;">
            <div style="border:2px solid #FF8A24; background:#FFF5E9; border-radius:12px; padding:0.75rem; text-align:center;">
              <div style="font-size:1.5rem;">🐕</div>
              <div style="font-weight:800; font-size:0.8rem; color:#FF8A24;">Dog (Selected)</div>
            </div>
            <div style="border:1px solid #EDE5DC; background:white; border-radius:12px; padding:0.75rem; text-align:center;">
              <div style="font-size:1.5rem;">🐈</div>
              <div style="font-weight:700; font-size:0.8rem; color:#555;">Cat</div>
            </div>
          </div>
          <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; margin-bottom:1rem;">
            <div style="font-size:0.7rem; color:#888;">Pet's Name</div>
            <div style="font-weight:700; font-size:0.9rem;">Rocky</div>
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Continue to Profile ➔</button>
        </div>
      `;
      break;

    case 4: // Home Dashboard
      contentHtml = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <div>
            <div style="font-size:0.75rem; color:#888;">Hello Aryan 👋</div>
            <div style="font-weight:800; font-size:1.15rem; color:#202020;">Rocky (Golden Ret.)</div>
          </div>
          <div style="width:36px; height:36px; border-radius:50%; background:#FF8A24; color:white; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:0.8rem;">AR</div>
        </div>
        <div style="background:linear-gradient(135deg, #FF8A24, #F97316); border-radius:16px; padding:1.25rem; color:white; margin-bottom:1rem;">
          <div style="font-size:0.7rem; text-transform:uppercase; opacity:0.9; font-weight:700;">Upcoming Vaccination</div>
          <div style="font-size:1.1rem; font-weight:800; margin:0.3rem 0;">Rabies Booster</div>
          <div style="font-size:0.8rem; opacity:0.95;">Due in 4 days • Dr. Priya's Clinic</div>
          <button style="background:white; color:#FF8A24; font-weight:800; font-size:0.75rem; padding:0.4rem 0.8rem; border-radius:99px; margin-top:0.75rem; border:none; cursor:pointer;">View Record</button>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem; margin-bottom:1rem;">
          <div style="background:#FFF5E9; border-radius:12px; padding:0.85rem; text-align:center;">
            <div style="font-size:0.75rem; color:#777;">Weight</div>
            <div style="font-weight:800; font-size:1.1rem; color:#FF8A24;">28.4 kg</div>
          </div>
          <div style="background:#E7F6EE; border-radius:12px; padding:0.85rem; text-align:center;">
            <div style="font-size:0.75rem; color:#777;">Status</div>
            <div style="font-weight:800; font-size:1.1rem; color:#259B69;">Healthy</div>
          </div>
        </div>
        <div style="font-weight:800; font-size:0.9rem; margin-bottom:0.6rem;">Care Reminders</div>
        <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; display:flex; align-items:center; justify-content:space-between; margin-bottom:0.5rem;">
          <div>
            <div style="font-weight:700; font-size:0.8rem;">Heartworm Pill</div>
            <div style="font-size:0.7rem; color:#888;">Today at 8:00 PM</div>
          </div>
          <input type="checkbox" checked style="width:18px; height:18px; accent-color:#FF8A24;">
        </div>
      `;
      break;

    case 5: // Pet Profile Overview
      contentHtml = `
        <div style="text-align:center; margin-bottom:1.25rem;">
          <div style="width:72px; height:72px; border-radius:50%; border:3px solid #FF8A24; margin:0 auto 0.5rem; background:#FFF5E9; display:flex; align-items:center; justify-content:center; font-size:1.75rem;">🐕</div>
          <div style="font-weight:800; font-size:1.2rem;">Rocky Raj</div>
          <div style="font-size:0.8rem; color:#888;">Golden Retriever • 2 yrs 4 mos</div>
        </div>
        <div style="background:white; border:1px solid #EDE5DC; border-radius:14px; padding:1rem; margin-bottom:1rem; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between; padding:0.4rem 0; border-bottom:1px solid #f5efe8;"><strong>Microchip:</strong> <span>985-1410-0921</span></div>
          <div style="display:flex; justify-content:space-between; padding:0.4rem 0; border-bottom:1px solid #f5efe8;"><strong>Sex:</strong> <span>Male (Neutered)</span></div>
          <div style="display:flex; justify-content:space-between; padding:0.4rem 0; border-bottom:1px solid #f5efe8;"><strong>Blood Group:</strong> <span>DEA 1.1 Pos</span></div>
          <div style="display:flex; justify-content:space-between; padding:0.4rem 0;"><strong>Primary Vet:</strong> <span>Dr. Priya Nair</span></div>
        </div>
        <div style="font-weight:800; font-size:0.9rem; margin-bottom:0.6rem;">Allergies &amp; Alerts</div>
        <div style="background:#FDE8E8; color:#C81E1E; border-radius:10px; padding:0.6rem 0.8rem; font-size:0.75rem; font-weight:700;">
          ⚠️ Mild reaction to Chicken protein
        </div>
      `;
      break;

    case 6: // Add New Pet Flow
      contentHtml = `
        <div style="padding:0.5rem 0;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
            <div style="font-weight:800; font-size:1.1rem;">Add New Pet</div>
            <span style="font-size:0.7rem; background:#FFF5E9; color:#FF8A24; font-weight:700; padding:0.2rem 0.5rem; border-radius:99px;">Step 2 of 3</span>
          </div>
          <div style="text-align:center; padding:1rem; border:2px dashed #FF8A24; border-radius:14px; background:#FFFDF9; margin-bottom:1rem;">
            <div style="font-size:1.75rem; margin-bottom:0.25rem;">📷</div>
            <div style="font-size:0.775rem; font-weight:700; color:#FF8A24;">Upload Pet Photo</div>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.6rem; font-size:0.8rem; margin-bottom:1rem;">
            <div style="background:white; border:1px solid #EDE5DC; border-radius:10px; padding:0.6rem 0.8rem;">
              <span style="color:#888; font-size:0.7rem; display:block;">Breed</span>
              <strong>Labrador Retriever</strong>
            </div>
            <div style="background:white; border:1px solid #EDE5DC; border-radius:10px; padding:0.6rem 0.8rem;">
              <span style="color:#888; font-size:0.7rem; display:block;">Date of Birth / Age</span>
              <strong>15 August 2024 (1 yr 7 mos)</strong>
            </div>
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Save Pet Profile ➔</button>
        </div>
      `;
      break;

    case 7: // Health Records Hub
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
            <div style="font-weight:800; font-size:1.1rem;">Health Records</div>
            <span style="font-size:0.7rem; background:#E7F6EE; color:#259B69; font-weight:700; padding:0.2rem 0.5rem; border-radius:99px;">☁ Synced</span>
          </div>
          <div style="display:flex; gap:0.4rem; overflow-x:auto; margin-bottom:0.85rem; padding-bottom:0.25rem;">
            <span style="background:#FF8A24; color:white; font-size:0.7rem; font-weight:700; padding:0.3rem 0.6rem; border-radius:99px; white-space:nowrap;">All (14)</span>
            <span style="background:#F3F4F6; color:#555; font-size:0.7rem; font-weight:600; padding:0.3rem 0.6rem; border-radius:99px; white-space:nowrap;">Vaccines</span>
            <span style="background:#F3F4F6; color:#555; font-size:0.7rem; font-weight:600; padding:0.3rem 0.6rem; border-radius:99px; white-space:nowrap;">Lab Tests</span>
            <span style="background:#F3F4F6; color:#555; font-size:0.7rem; font-weight:600; padding:0.3rem 0.6rem; border-radius:99px; white-space:nowrap;">Prescriptions</span>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.6rem;">
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong style="font-size:0.825rem; display:block;">Annual Blood Biochemistry</strong>
                <span style="font-size:0.7rem; color:#888;">Dr. Priya • 14 Jan 2026</span>
              </div>
              <span style="font-size:0.75rem; color:#FF8A24; font-weight:700;">PDF ↓</span>
            </div>
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong style="font-size:0.825rem; display:block;">Rabies Vaccination Certificate</strong>
                <span style="font-size:0.7rem; color:#888;">City Vet Hospital • 10 Mar 2025</span>
              </div>
              <span style="font-size:0.75rem; color:#FF8A24; font-weight:700;">PDF ↓</span>
            </div>
          </div>
        </div>
      `;
      break;

    case 8: // OCR Scanner
      contentHtml = `
        <div style="padding:0.25rem 0; text-align:center;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.25rem;">Camera OCR Scanner</div>
          <div style="font-size:0.75rem; color:#666; margin-bottom:0.85rem;">Scan vet prescription or lab sheet</div>
          <div style="position:relative; width:100%; height:180px; background:#202020; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; color:white; margin-bottom:0.85rem;">
            <div style="border:2px dashed #FF8A24; width:85%; height:75%; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <span style="font-size:1.5rem; margin-bottom:0.3rem;">📄</span>
              <span style="font-size:0.75rem; color:#FF8A24; font-weight:700;">Scanning Document...</span>
            </div>
          </div>
          <div style="background:#E7F6EE; border-radius:10px; padding:0.65rem; text-align:left; font-size:0.75rem; color:#259B69; margin-bottom:0.85rem;">
            <strong>✓ Auto-Detected:</strong> Dr. Priya Clinic • Cephalexin 300mg • 2x Daily
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Confirm &amp; Save Record</button>
        </div>
      `;
      break;

    case 9: // Vaccination Timeline
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.35rem;">Vaccination Roadmap</div>
          <div style="font-size:0.75rem; color:#666; margin-bottom:1rem;">Canine core &amp; lifestyle schedule</div>
          <div style="display:flex; flex-direction:column; gap:0.75rem; border-left:3px solid #FF8A24; padding-left:1rem; margin-left:0.5rem;">
            <div>
              <span style="font-size:0.7rem; color:#259B69; font-weight:800;">✓ COMPLETED</span>
              <div style="font-weight:800; font-size:0.85rem;">DHPP 3rd Booster</div>
              <div style="font-size:0.7rem; color:#888;">Given: 12 Jan 2025 • Next: Jan 2028</div>
            </div>
            <div>
              <span style="font-size:0.7rem; color:#EA580C; font-weight:800;">⚠️ IMPENDING (4 DAYS)</span>
              <div style="font-weight:800; font-size:0.85rem; color:#EA580C;">Annual Rabies Vaccine</div>
              <div style="font-size:0.7rem; color:#888;">Due: 28 March 2026 • 1-Tap Booking below</div>
            </div>
            <div>
              <span style="font-size:0.7rem; color:#888; font-weight:800;">SCHEDULED</span>
              <div style="font-weight:800; font-size:0.85rem;">Bordetella (Kennel Cough)</div>
              <div style="font-size:0.7rem; color:#888;">Due: 15 August 2026</div>
            </div>
          </div>
        </div>
      `;
      break;

    case 10: // Smart Reminders Dashboard
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
            <div style="font-weight:800; font-size:1.1rem;">Smart Reminders</div>
            <button style="background:#FFF5E9; color:#FF8A24; border:none; border-radius:99px; font-size:0.7rem; font-weight:800; padding:0.25rem 0.6rem;">+ Add</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.6rem;">
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong style="font-size:0.825rem; display:block;">Heartworm Chewable</strong>
                <span style="font-size:0.7rem; color:#FF8A24; font-weight:700;">Tonight at 8:00 PM (Recurring Monthly)</span>
              </div>
              <input type="checkbox" style="width:18px; height:18px; accent-color:#FF8A24;">
            </div>
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong style="font-size:0.825rem; display:block;">Flea &amp; Tick Collar Check</strong>
                <span style="font-size:0.7rem; color:#888;">Tomorrow at 10:00 AM</span>
              </div>
              <input type="checkbox" style="width:18px; height:18px; accent-color:#FF8A24;">
            </div>
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong style="font-size:0.825rem; display:block;">Deworming Tablet</strong>
                <span style="font-size:0.7rem; color:#888;">Due in 12 days</span>
              </div>
              <input type="checkbox" style="width:18px; height:18px; accent-color:#FF8A24;">
            </div>
          </div>
        </div>
      `;
      break;

    case 11: // Create Reminder
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.75rem;">Create Reminder</div>
          <div style="display:flex; flex-direction:column; gap:0.6rem; font-size:0.8rem; margin-bottom:1rem;">
            <div style="background:white; border:1px solid #EDE5DC; border-radius:10px; padding:0.6rem 0.8rem;">
              <span style="color:#888; font-size:0.7rem; display:block;">Reminder Title</span>
              <strong>Daily Probiotic Powder</strong>
            </div>
            <div style="background:white; border:1px solid #EDE5DC; border-radius:10px; padding:0.6rem 0.8rem;">
              <span style="color:#888; font-size:0.7rem; display:block;">Cadence &amp; Time</span>
              <strong>Every Morning at 8:30 AM</strong>
            </div>
          </div>
          <div style="background:#FFF5E9; border-radius:10px; padding:0.75rem; font-size:0.75rem; margin-bottom:1rem;">
            <strong style="color:#FF8A24;">Vet Auto-Protocol:</strong> Suggest 21-day cycle after antibiotics.
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Schedule Reminder</button>
        </div>
      `;
      break;

    case 12: // Veterinary Directory
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.5rem;">Verified Vet Clinics</div>
          <div style="display:flex; gap:0.4rem; margin-bottom:0.75rem;">
            <span style="background:#FF8A24; color:white; font-size:0.7rem; font-weight:700; padding:0.25rem 0.6rem; border-radius:99px;">Nearby (3km)</span>
            <span style="background:#FDE8E8; color:#C81E1E; font-size:0.7rem; font-weight:700; padding:0.25rem 0.6rem; border-radius:99px;">🚨 24/7 Emergency</span>
          </div>
          <div style="background:white; border:1.5px solid #FF8A24; border-radius:14px; padding:0.85rem; margin-bottom:0.6rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <strong style="font-size:0.85rem; display:block;">Dr. Priya Nair's Clinic</strong>
                <span style="font-size:0.725rem; color:#888;">Indiranagar • 1.2 km away</span>
              </div>
              <span style="font-size:0.75rem; color:#259B69; font-weight:800;">⭐ 4.9</span>
            </div>
            <div style="margin-top:0.5rem; display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.75rem; font-weight:700; color:#202020;">₹650 / Consult</span>
              <button style="background:#FF8A24; color:white; font-size:0.7rem; font-weight:700; padding:0.35rem 0.75rem; border-radius:99px; border:none;">Book Slot</button>
            </div>
          </div>
        </div>
      `;
      break;

    case 13: // Doctor Profile
      contentHtml = `
        <div style="padding:0.25rem 0; text-align:center;">
          <div style="width:64px; height:64px; border-radius:50%; background:#FFF5E9; border:2px solid #FF8A24; margin:0 auto 0.5rem; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">👩‍⚕️</div>
          <div style="font-weight:800; font-size:1.15rem;">Dr. Priya Nair</div>
          <div style="font-size:0.75rem; color:#888; margin-bottom:0.75rem;">BVSc &amp; AH • 12 Years Experience</div>
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:0.4rem; margin-bottom:1rem; font-size:0.75rem;">
            <div style="background:#F9FAFB; padding:0.5rem; border-radius:8px;"><strong>4.9 ★</strong><span style="display:block; color:#888; font-size:0.65rem;">184 Reviews</span></div>
            <div style="background:#F9FAFB; padding:0.5rem; border-radius:8px;"><strong>₹650</strong><span style="display:block; color:#888; font-size:0.65rem;">Video / Clinic</span></div>
            <div style="background:#F9FAFB; padding:0.5rem; border-radius:8px;"><strong>15 min</strong><span style="display:block; color:#888; font-size:0.65rem;">Avg Response</span></div>
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Select Time Slot</button>
        </div>
      `;
      break;

    case 14: // Appointment Booking
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.75rem;">Choose Appointment Slot</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-bottom:0.85rem;">
            <div style="border:2px solid #FF8A24; background:#FFF5E9; border-radius:10px; padding:0.6rem; text-align:center; font-size:0.75rem; font-weight:800; color:#FF8A24;">📹 Video Teleconsult</div>
            <div style="border:1px solid #EDE5DC; background:white; border-radius:10px; padding:0.6rem; text-align:center; font-size:0.75rem; font-weight:700; color:#666;">🏥 In-Clinic Visit</div>
          </div>
          <div style="font-size:0.75rem; font-weight:700; margin-bottom:0.4rem;">Select Date (March 2026):</div>
          <div style="display:flex; gap:0.4rem; margin-bottom:0.85rem;">
            <span style="border:2px solid #FF8A24; background:#FFF5E9; padding:0.4rem 0.6rem; border-radius:8px; font-size:0.75rem; font-weight:800; color:#FF8A24; text-align:center;">Today<br>24</span>
            <span style="border:1px solid #EDE5DC; padding:0.4rem 0.6rem; border-radius:8px; font-size:0.75rem; font-weight:700; color:#666; text-align:center;">Wed<br>25</span>
            <span style="border:1px solid #EDE5DC; padding:0.4rem 0.6rem; border-radius:8px; font-size:0.75rem; font-weight:700; color:#666; text-align:center;">Thu<br>26</span>
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Confirm Appointment (10:30 AM)</button>
        </div>
      `;
      break;

    case 15: // Healthcare Marketplace
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
            <div style="font-weight:800; font-size:1.1rem;">Care Store</div>
            <span style="font-size:0.7rem; color:#259B69; font-weight:700;">✓ Vet Verified Only</span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem;">
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; text-align:center;">
              <div style="font-size:1.5rem; margin-bottom:0.25rem;">🥫</div>
              <strong style="font-size:0.75rem; display:block;">Royal Canin Renal</strong>
              <span style="font-size:0.7rem; color:#FF8A24; font-weight:800;">₹1,850</span>
              <button style="margin-top:0.4rem; width:100%; background:#FFF5E9; color:#FF8A24; border:none; padding:0.3rem; border-radius:6px; font-size:0.7rem; font-weight:800;">+ Add</button>
            </div>
            <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; text-align:center;">
              <div style="font-size:1.5rem; margin-bottom:0.25rem;">💊</div>
              <strong style="font-size:0.75rem; display:block;">NexGard Chewables</strong>
              <span style="font-size:0.7rem; color:#FF8A24; font-weight:800;">₹920</span>
              <button style="margin-top:0.4rem; width:100%; background:#FFF5E9; color:#FF8A24; border:none; padding:0.3rem; border-radius:6px; font-size:0.7rem; font-weight:800;">+ Add</button>
            </div>
          </div>
        </div>
      `;
      break;

    case 16: // Product Detail & Facts
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="width:100%; height:120px; background:#FFF5E9; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:2.5rem; margin-bottom:0.75rem;">💊</div>
          <div style="font-weight:800; font-size:1.05rem;">NexGard Spectra Chewables</div>
          <div style="font-size:0.75rem; color:#259B69; font-weight:700; margin-bottom:0.5rem;">✓ Vet Prescribed for Rocky (28.4 kg)</div>
          <div style="background:#F9FAFB; border-radius:10px; padding:0.75rem; font-size:0.725rem; line-height:1.45; margin-bottom:0.85rem;">
            <strong>Target Dosage:</strong> 1 chew per month for heartworm, ticks, fleas &amp; intestinal worms.
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Add to Cart (₹920)</button>
        </div>
      `;
      break;

    case 17: // Shopping Cart
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.75rem;">Your Cart (2 Items)</div>
          <div style="background:#FFF5E9; border:1px solid #FFD0A6; border-radius:10px; padding:0.6rem 0.8rem; font-size:0.725rem; color:#EA580C; margin-bottom:0.75rem; font-weight:700;">
            🔄 Auto-Refill Active: Save 10% on monthly recurring delivery
          </div>
          <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; margin-bottom:0.85rem; font-size:0.8rem;">
            <div style="display:flex; justify-content:space-between; margin-bottom:0.3rem;"><span>Subtotal:</span> <strong>₹2,770</strong></div>
            <div style="display:flex; justify-content:space-between; margin-bottom:0.3rem; color:#259B69;"><span>Auto-Refill Discount:</span> <strong>-₹277</strong></div>
            <div style="display:flex; justify-content:space-between; font-weight:800; font-size:0.9rem; padding-top:0.4rem; border-top:1px solid #f0f0f0;"><span>Total:</span> <span style="color:#FF8A24;">₹2,493</span></div>
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #FF8A24, #EA580C); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Proceed to Checkout ➔</button>
        </div>
      `;
      break;

    case 18: // Secure Checkout
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.75rem;">Secure Checkout</div>
          <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; margin-bottom:0.6rem; font-size:0.75rem;">
            <span style="color:#888; display:block;">Delivery Address</span>
            <strong>Aryan Raj • 402 Palm Heights, Indiranagar, BLR</strong>
          </div>
          <div style="font-size:0.75rem; font-weight:700; margin-bottom:0.4rem;">Payment Method:</div>
          <div style="display:flex; flex-direction:column; gap:0.4rem; margin-bottom:0.85rem;">
            <div style="border:2px solid #FF8A24; background:#FFF5E9; border-radius:8px; padding:0.6rem; font-size:0.75rem; font-weight:800; color:#FF8A24;">⚡ UPI (Google Pay / PhonePe)</div>
            <div style="border:1px solid #EDE5DC; background:white; border-radius:8px; padding:0.6rem; font-size:0.75rem; font-weight:600; color:#666;">💳 Credit / Debit Card</div>
          </div>
          <button style="width:100%; background:linear-gradient(135deg, #259B69, #1F7D54); color:white; font-weight:800; font-size:0.8rem; padding:0.7rem; border-radius:10px; border:none;">Pay ₹2,493 &amp; Subscribe</button>
        </div>
      `;
      break;

    case 19: // Orders & Auto-Refills
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.75rem;">Active Subscriptions</div>
          <div style="background:white; border:1.5px solid #259B69; border-radius:14px; padding:0.85rem; margin-bottom:0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
              <strong style="font-size:0.85rem;">NexGard Spectra Monthly</strong>
              <span style="font-size:0.65rem; background:#E7F6EE; color:#259B69; font-weight:800; padding:0.2rem 0.5rem; border-radius:99px;">● Active</span>
            </div>
            <div style="font-size:0.725rem; color:#666; margin-bottom:0.5rem;">Next Dispatch: 12 April 2026 (Automatic)</div>
            <div style="display:flex; gap:0.5rem;">
              <button style="flex:1; background:#F3F4F6; color:#555; border:none; padding:0.35rem; border-radius:6px; font-size:0.7rem; font-weight:700;">Skip Month</button>
              <button style="flex:1; background:#FFF5E9; color:#FF8A24; border:none; padding:0.35rem; border-radius:6px; font-size:0.7rem; font-weight:800;">Order Now</button>
            </div>
          </div>
        </div>
      `;
      break;

    case 20: // Multi-Pet Settings
      contentHtml = `
        <div style="padding:0.25rem 0;">
          <div style="font-weight:800; font-size:1.1rem; margin-bottom:0.75rem;">Account &amp; Family Care</div>
          <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; margin-bottom:0.6rem; font-size:0.8rem;">
            <div style="font-weight:800; margin-bottom:0.35rem;">Family Sharing</div>
            <div style="font-size:0.725rem; color:#666; margin-bottom:0.5rem;">Caregivers linked to Rocky:</div>
            <div style="display:flex; align-items:center; gap:0.5rem;">
              <span style="background:#FF8A24; color:white; width:26px; height:26px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-size:0.7rem; font-weight:bold;">AR</span>
              <span style="font-size:0.75rem; font-weight:700;">Aryan (Owner)</span>
            </div>
          </div>
          <div style="background:white; border:1px solid #EDE5DC; border-radius:12px; padding:0.75rem; margin-bottom:0.85rem; font-size:0.8rem;">
            <div style="font-weight:800; margin-bottom:0.2rem;">Data &amp; Privacy</div>
            <div style="font-size:0.725rem; color:#888;">Export all medical records as encrypted PDF</div>
            <button style="margin-top:0.4rem; background:#FFF5E9; color:#FF8A24; border:none; padding:0.35rem 0.75rem; border-radius:6px; font-size:0.725rem; font-weight:800;">Export PDF Records ➔</button>
          </div>
        </div>
      `;
      break;

    default:
      contentHtml = `
        <div style="background:white; border:1px solid #EDE5DC; border-radius:16px; padding:1.5rem; text-align:center;">
          <div style="width:48px; height:48px; border-radius:50%; background:#FFF0DF; color:#FF8A24; display:flex; align-items:center; justify-content:center; margin:0 auto 1rem; font-size:1.25rem; font-weight:bold;">${screen.id}</div>
          <div style="font-weight:800; font-size:1.05rem; color:#202020; margin-bottom:0.4rem;">${screen.title}</div>
          <div style="font-size:0.75rem; color:#FF8A24; font-weight:700; text-transform:uppercase; margin-bottom:1rem;">${screen.category}</div>
          <p style="font-size:0.8rem; color:#666; line-height:1.5;">${screen.desc}</p>
        </div>
      `;
  }

  container.innerHTML = contentHtml;
}

/**
 * 10. FIVE WHYS INTERACTIVE STEPPER
 */
function initFiveWhys() {
  const steps = document.querySelectorAll('.why-step');
  const revealBtn = document.getElementById('fiveWhysRevealAll');

  if (revealBtn) {
    revealBtn.addEventListener('click', () => {
      steps.forEach((s, idx) => {
        setTimeout(() => {
          s.style.opacity = '1';
          s.style.transform = 'translateX(0)';
        }, idx * 150);
      });
      revealBtn.style.display = 'none';
    });
  }
}

/**
 * 11. TECHNICAL ARCHITECTURE NODE TOOLTIPS
 */
function initArchNodes() {
  const nodes = document.querySelectorAll('.arch-node-chip');
  const modalDesc = document.getElementById('archDetailText');
  const modalTitle = document.getElementById('archDetailTitle');
  const modalBox = document.getElementById('archDetailBox');

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const title = node.getAttribute('data-node-title') || node.textContent.trim();
      const desc = node.getAttribute('data-node-desc') || 'Core microservice managing state, isolation, and reliable delivery.';

      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalBox) {
        modalBox.style.display = 'block';
        modalBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

/**
 * 12. ROADMAP PHASES EXPANSION
 */
function initRoadmapPhases() {
  const phaseCards = document.querySelectorAll('.roadmap-phase-card');
  const detailPanes = document.querySelectorAll('.phase-detail-pane');

  phaseCards.forEach(card => {
    card.addEventListener('click', () => {
      const phaseId = card.getAttribute('data-phase');
      phaseCards.forEach(c => c.classList.remove('active'));
      detailPanes.forEach(p => p.style.display = 'none');

      card.classList.add('active');
      const targetPane = document.getElementById(phaseId);
      if (targetPane) targetPane.style.display = 'block';
    });
  });
}

/**
 * 13. IA TREE NODES EXPAND/COLLAPSE
 */
function initIaTreeNodes() {
  const toggles = document.querySelectorAll('.ia-branch-title');

  toggles.forEach(t => {
    t.style.cursor = 'pointer';
    t.addEventListener('click', () => {
      const list = t.nextElementSibling;
      if (list) {
        const isCollapsed = list.style.display === 'none';
        list.style.display = isCollapsed ? 'flex' : 'none';
      }
    });
  });
}

/**
 * 14. DESIGN SYSTEM TABS
 */
function initDesignSystemTabs() {
  const dsTabs = document.querySelectorAll('.ds-tab-btn');
  const dsPanes = document.querySelectorAll('.ds-tab-pane');

  dsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-ds-tab');
      dsTabs.forEach(t => t.classList.remove('active'));
      dsPanes.forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
      });

      tab.classList.add('active');
      const pane = document.getElementById(targetId);
      if (pane) {
        pane.classList.add('active');
        pane.style.display = 'block';
      }
    });
  });
}

/**
 * 15. BEFORE / AFTER COMPARISON TOGGLE
 */
function initBeforeAfterToggle() {
  const beforeBtn = document.getElementById('showBeforeUx');
  const afterBtn = document.getElementById('showAfterUx');
  const beforeCard = document.getElementById('uxStateBefore');
  const afterCard = document.getElementById('uxStateAfter');

  if (beforeBtn && afterBtn && beforeCard && afterCard) {
    beforeBtn.addEventListener('click', () => {
      beforeBtn.classList.add('active');
      afterBtn.classList.remove('active');
      beforeCard.style.display = 'block';
      afterCard.style.display = 'none';
    });

    afterBtn.addEventListener('click', () => {
      afterBtn.classList.add('active');
      beforeBtn.classList.remove('active');
      beforeCard.style.display = 'none';
      afterCard.style.display = 'block';
    });
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   5. CHART.JS VISUALIZATIONS & REAL-TIME ANALYTICS
   ────────────────────────────────────────────────────────────────────────── */
/**
 * charts.js — PetCure Case Study
 * Chart.js (CDN) data-visualization layer.
 *
 * All charts are:
 *   • Lazy-rendered via IntersectionObserver (fires once on first viewport entry).
 *   • Responsive (responsive: true, maintainAspectRatio: true).
 *   • Styled with PetCure brand palette.
 *   • Initialised inside DOMContentLoaded with a CDN-load retry guard.
 *
 * Brand colours
 *   Orange   #FF8A24
 *   Cream    #FFF0DF
 *   Green    #259B69
 *   Dark     #202020
 */

/* ──────────────────────────────────────────────────────────────────────────
   CREATIVE DESIGN FEATURES (3D Tilt, Phone Clock, Swatch Copy)
   ────────────────────────────────────────────────────────────────────────── */

function init3DTiltCards() {
  const tiltElements = document.querySelectorAll('.hero-main-card, .smartphone-frame');
  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// 2. Creative Live Smartphone Status Bar Clock
function initPhoneClock() {
  const clockEl = document.getElementById('phoneLiveClock');
  if (!clockEl) return;
  function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}`;
  }
  updateTime();
  setInterval(updateTime, 15000);
}

// 3. Creative Micro-Toast Notification Utility
function showCreativeToast(message) {
  let toast = document.getElementById('creativeToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'creativeToast';
    toast.className = 'creative-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>🐾</span> ${message}`;
  toast.classList.add('is-visible');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

// 4. Interactive Click-to-Copy Design System Swatches
function initSwatchCopy() {
  const swatches = document.querySelectorAll('.ds-swatch-card');
  swatches.forEach(card => {
    card.setAttribute('title', 'Click to copy color hex code');
    card.addEventListener('click', () => {
      const hexEl = card.querySelector('.ds-swatch-hex');
      if (!hexEl) return;
      const text = hexEl.textContent.trim();
      const hexMatch = text.match(/#[0-9A-Fa-f]{6}/);
      const hex = hexMatch ? hexMatch[0] : text.split('•')[0].trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(() => {
          showCreativeToast(`Copied <strong>${hex}</strong> to clipboard! ✨`);
        }).catch(() => {
          showCreativeToast(`Selected <strong>${hex}</strong> ✨`);
        });
      } else {
        showCreativeToast(`Selected <strong>${hex}</strong> ✨`);
      }
    });
  });
}

// Helper: Initialize all interactive widgets, tabs, calculators and flows
function initInteractions() {
  const tasks = [
    ['Animated Counters', initAnimatedCounters],
    ['Persona Switcher', initPersonaSwitcher],
    ['Journey Toggle', initJourneyToggle],
    ['Accordions', initAccordions],
    ['RICE Calculator', initRiceCalculator],
    ['User Flow Selector', initFlowSelector],
    ['Wireframe Tabs', initWireframeTabs],
    ['Mockup Carousel', initMockupCarousel],
    ['Five Whys', initFiveWhys],
    ['Architecture Nodes', initArchNodes],
    ['Roadmap Phases', initRoadmapPhases],
    ['IA Tree Nodes', initIaTreeNodes],
    ['Design System Tabs', initDesignSystemTabs],
    ['Before/After Toggle', initBeforeAfterToggle],
  ];

  tasks.forEach(([name, fn]) => {
    try {
      if (typeof fn === 'function') fn();
    } catch (err) {
      console.warn(`[PetCure Init] ${name} error:`, err);
    }
  });
}

// Helper: Smooth anchor navigation



/* ──────────────────────────────────────────────────────────────────────────
   MASTER INITIALIZATION & BOOT ORCHESTRATOR
   ────────────────────────────────────────────────────────────────────────── */

// Helper: Smooth anchor navigation
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
        if (window.history && window.history.pushState) {
          window.history.pushState(null, null, targetId);
        }
      }
    });
  });
}

// Helper: Real-time integration between RICE calculator and interactive Chart
window.updateRiceCalculatorChart = function(customScore) {
  if (typeof window.updateRiceChart === 'function' && typeof RICE_STATIC !== 'undefined') {
    const dynamicFeatures = [
      ...RICE_STATIC.filter(f => !f.name.includes('Custom Feature')),
      { name: 'Custom Feature (Interactive)', score: customScore, isCustom: true }
    ];
    window.updateRiceChart(dynamicFeatures);
  }
};

// Master App Initializer
function initPetCureApp() {
  console.log('🐾 PetCure PM Case Study Initialized — Native Visualizations Active');

  // 1. Render all icons
  try {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  } catch (e) {
    console.warn('Icon render notice:', e);
  }

  // 2. Smooth anchor scrolling
  try { initSmoothScroll(); } catch (e) {}

  // 3. Initialize Interactive Widgets, Wireframes, Personas, Flow Tabs, Design System
  try {
    initInteractions();
  } catch (e) {
    console.warn('Interactive widgets notice:', e);
  }

  // 4. Initialize Data Visualizations & Proper Charts
  try {
    if (typeof PetCureCharts !== 'undefined' && typeof PetCureCharts.initCharts === 'function') {
      PetCureCharts.initCharts();
    }
  } catch (e) {
    console.warn('Charts init notice:', e);
  }

  // 5. Initialize Creative Design Features (3D Tilt, Swatch Copy, Phone Clock, Dock)
  try { init3DTiltCards(); } catch (e) {}
  try { initPhoneClock(); } catch (e) {}
  try { initSwatchCopy(); } catch (e) {}
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPetCureApp);
} else {
  initPetCureApp();
}
