import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  createContext,
  useContext,
} from 'react';

/**
 * ============================================================================
 * ANKIT PAL — ACTIVE PROOF-OF-WORK PORTFOLIO (SELF-CONTAINED SINGLE-FILE MVP)
 * ============================================================================
 * Zero external icon or animation libraries — pure React + Tailwind + Canvas/SVG.
 *
 * Design System (Editorial Systems-Engineering Dark Mode):
 *  - Obsidian Canvas:  #090B0E
 *  - Elevated Slate:   #11151C / #161B24
 *  - Hairline Borders: #242C38
 *  - Primary Copper:   #E08A3C
 *  - Telemetry Green:  #34D399
 *  - Primary Ink:      #F3F5F8
 *  - Muted Slate:      #8E99A8
 *
 * All 10 Reference Effects Integrated:
 *  01. Particle Portrait ("AP" Monogram + Connecting Data Lines)
 *  02. ASCII Matrix Mode (Live Backend Telemetry Stream)
 *  03. Ordered 4x4 Bayer Dither Burst Shockwave
 *  04. Venom Button (Magnetic Pointer Tracking + SVG Gooey Droplets)
 *  05. 4-Layer 3D Exploded View (2-Stage Click-Shuffle + Pointer Drag-to-Top)
 *  06. 3D Helical Systems Archive (Auto-Rotating + Personal Projects + Modal)
 *  07. Liquid Distortion (SVG feTurbulence + feDisplacementMap)
 *  08. Multi-Domain Image Accordion (4 Engineering Pillars)
 *  09. Before / After Architecture Comparison Slider
 *  10. 3D Parallax Career & Education Timeline
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// INLINE SVG ICONS (Zero external dependencies)
// ----------------------------------------------------------------------------
function Icon({ name, className = 'w-4 h-4' }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'eye':
      return (
        <svg {...common}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'eye-off':
      return (
        <svg {...common}>
          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      );
    case 'activity':
      return (
        <svg {...common}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...common}>
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      );
    case 'play':
      return (
        <svg {...common}>
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case 'x':
      return (
        <svg {...common}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'arrow-up-right':
      return (
        <svg {...common}>
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      );
    case 'arrow-up':
      return (
        <svg {...common}>
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...common}>
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...common}>
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
    case 'zap':
      return (
        <svg {...common}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
        </svg>
      );
    case 'server':
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'database':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      );
    case 'grip':
      return (
        <svg {...common}>
          <circle cx="9" cy="6" r="1" />
          <circle cx="9" cy="12" r="1" />
          <circle cx="9" cy="18" r="1" />
          <circle cx="15" cy="6" r="1" />
          <circle cx="15" cy="12" r="1" />
          <circle cx="15" cy="18" r="1" />
        </svg>
      );
    case 'rotate-ccw':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    case 'reverse':
      return (
        <svg {...common}>
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...common}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...common}>
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'map-pin':
      return (
        <svg {...common}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'move-h':
      return (
        <svg {...common}>
          <polyline points="18 8 22 12 18 16" />
          <polyline points="6 8 2 12 6 16" />
          <line x1="2" y1="12" x2="22" y2="12" />
        </svg>
      );
    case 'send':
      return (
        <svg {...common}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    default:
      return null;
  }
}

// ----------------------------------------------------------------------------
// SHARED CONTEXT & VERIFIED PROFILE DATA
// ----------------------------------------------------------------------------
const UIContext = createContext({
  inspectMode: false,
  reducedMotion: false,
});

const PROFILE = {
  name: 'Ankit Pal',
  role: 'Java Backend Developer · Scalable Enterprise Systems & Integrations',
  location: 'Bangalore, India',
  email: 'ankitpal28090016@gmail.com',
  phone: '+91 8176939643',
  linkedin: 'https://www.linkedin.com/in/ankit-pal-0004101b7/',
  github: 'https://github.com/ankitpal26',
  summary:
    'Java Backend Developer with 2+ years of experience designing and developing scalable enterprise applications using Java, Spring Boot, Microservices, PostgreSQL, and REST APIs. Experienced in integrating SuccessFactors OData APIs, Microsoft Graph API, and AWS S3 services to automate workforce management and document processing workflows.',
};

const SKILL_GROUPS = [
  { label: 'Core & Runtime', items: ['Java', 'SQL', 'Multithreading'] },
  {
    label: 'Spring Ecosystem',
    items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate', 'JPA', 'Spring Data JPA'],
  },
  {
    label: 'Architecture',
    items: ['Microservices', 'REST APIs', 'Caching', 'Batch Processing', 'Scheduler Jobs'],
  },
  { label: 'Data & Cloud', items: ['PostgreSQL', 'MySQL', 'AWS S3'] },
  {
    label: 'Integrations',
    items: ['Feign Client', 'SuccessFactors OData API', 'Microsoft Graph API', 'SharePoint'],
  },
  {
    label: 'Delivery & Tools',
    items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'Agile Development'],
  },
];

// ----------------------------------------------------------------------------
// LIVE INSPECT EFFECTS INSTRUMENTATION BADGE
// ----------------------------------------------------------------------------
function InspectBadge({ number, name, api }) {
  const { inspectMode } = useContext(UIContext);
  if (!inspectMode) return null;

  return (
    <div className="pointer-events-none absolute top-4 right-4 z-30 hidden items-center gap-2 rounded-sm border border-[#E08A3C]/70 bg-[#090B0E]/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F3F5F8] shadow-lg sm:inline-flex">
      <span className="font-bold text-[#E08A3C]">#{number}</span>
      <span>{name}</span>
      <span className="text-[#8E99A8]">·</span>
      <span className="text-[#34D399]">{api}</span>
    </div>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 04: Venom Button (Magnetic Pointer Tracking + SVG Gooey Droplets)
// ----------------------------------------------------------------------------
function VenomButton({ children, onClick, variant = 'primary', className = '' }) {
  const { reducedMotion } = useContext(UIContext);
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e) => {
    if (reducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({
      x: Math.max(-12, Math.min(12, dx)),
      y: Math.max(-8, Math.min(8, dy)),
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const isPrimary = variant === 'primary';

  return (
    <div
      className={`relative inline-block ${className}`}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion
          ? 'none'
          : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: hovered
          ? 'transform 0.14s ease-out'
          : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {!reducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ filter: 'url(#venom-goo-global)' }}
          aria-hidden="true"
        >
          <span
            className={`absolute inset-0 rounded-sm transition-all duration-300 ${
              isPrimary ? 'bg-[#E08A3C]' : 'bg-[#34D399]/30'
            }`}
          />
          <span
            className={`absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 rounded-full transition-all duration-500 ${
              isPrimary ? 'bg-[#E08A3C]' : 'bg-[#34D399]/60'
            }`}
            style={{
              transform: hovered
                ? 'translate(-14px, -16px) scale(0.95)'
                : 'translate(0px, -50%) scale(0.4)',
              opacity: hovered ? 0.9 : 0,
            }}
          />
          <span
            className={`absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 rounded-full transition-all duration-500 ${
              isPrimary ? 'bg-[#E08A3C]' : 'bg-[#34D399]/60'
            }`}
            style={{
              transform: hovered
                ? 'translate(14px, 14px) scale(0.9)'
                : 'translate(0px, -50%) scale(0.4)',
              opacity: hovered ? 0.85 : 0,
            }}
          />
        </div>
      )}

      <button
        ref={btnRef}
        type="button"
        onClick={onClick}
        className={`relative inline-flex items-center gap-2 rounded-sm px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
          isPrimary
            ? 'bg-[#E08A3C] text-[#090B0E] hover:bg-[#F3F5F8]'
            : 'border border-[#242C38] bg-[#11151C] text-[#F3F5F8] hover:border-[#34D399] hover:text-[#34D399]'
        }`}
      >
        {children}
      </button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// EFFECTS 01 & 02: Particle Portrait ("AP" Monogram) & ASCII Matrix Mode
// ----------------------------------------------------------------------------
const ASCII_TOKENS = [
  'JAVA',
  'SPRING_BOOT',
  'MICROSERVICES',
  'POSTGRESQL',
  'ODATA_SYNC',
  'MS_GRAPH',
  'AWS_S3',
  'FEIGN_CLIENT',
  'BATCH_JOBS',
  'CACHE_HIT',
  'DEX_WORKBENCH',
  'SCHEDULER',
];

function HeroPortraitCanvas({ mode }) {
  const { reducedMotion } = useContext(UIContext);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles = [];
    let asciiColumns = [];

    const buildParticles = (w, h) => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext('2d');
      if (!octx) return [];

      octx.clearRect(0, 0, off.width, off.height);
      octx.fillStyle = '#FFFFFF';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      const fontSize = Math.min(off.width * 0.42, off.height * 0.48, 168);
      octx.font = `700 ${fontSize}px ui-serif, Georgia, serif`;
      octx.fillText('AP', off.width / 2, off.height / 2 + 4);

      octx.strokeStyle = '#FFFFFF';
      octx.lineWidth = 3;
      octx.beginPath();
      octx.arc(
        off.width / 2,
        off.height / 2,
        Math.min(off.width, off.height) * 0.38,
        0,
        Math.PI * 2
      );
      octx.stroke();

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(7, Math.floor(Math.min(off.width, off.height) / 50));
      const pts = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = img[(y * off.width + x) * 4 + 3];
          if (alpha > 110) {
            const distFromCenter = Math.hypot(x - off.width / 2, y - off.height / 2);
            const isRing = distFromCenter > Math.min(off.width, off.height) * 0.32;
            pts.push({
              ox: x,
              oy: y,
              x: x + (Math.random() - 0.5) * 26,
              y: y + (Math.random() - 0.5) * 26,
              vx: 0,
              vy: 0,
              size: isRing ? 1.8 : 2.1,
              color: isRing
                ? '#34D399'
                : Math.random() > 0.25
                ? '#E08A3C'
                : '#F3F5F8',
            });
          }
        }
      }
      return pts;
    };

    const buildAsciiColumns = (w, h) => {
      const colW = 18;
      const count = Math.max(1, Math.floor(w / colW));
      return Array.from({ length: count }, (_, idx) => ({
        x: idx * colW + 6,
        y: Math.random() * h,
        speed: 0.7 + Math.random() * 1.3,
        token: ASCII_TOKENS[idx % ASCII_TOKENS.length],
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(260, rect.width);
      height = Math.max(280, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = buildParticles(width, height);
      asciiColumns = buildAsciiColumns(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const render = () => {
      tick += 1;

      if (mode === 'particle') {
        ctx.fillStyle = '#090B0E';
        ctx.fillRect(0, 0, width, height);

        // Subtle architectural grid
        ctx.strokeStyle = 'rgba(243, 245, 248, 0.035)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < width; gx += 32) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
          ctx.stroke();
        }
        for (let gy = 0; gy < height; gy += 32) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(width, gy);
          ctx.stroke();
        }

        const ptr = pointerRef.current;
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          if (!reducedMotion) {
            if (ptr.active) {
              const dx = p.x - ptr.x;
              const dy = p.y - ptr.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 84 && dist > 0.1) {
                const force = (84 - dist) / 84;
                p.vx += (dx / dist) * force * 2.5;
                p.vy += (dy / dist) * force * 2.5;
              }
            }
            p.vx += (p.ox - p.x) * 0.075;
            p.vy += (p.oy - p.y) * 0.075;
            p.vx *= 0.82;
            p.vy *= 0.82;
            p.x += p.vx;
            p.y += p.vy;
          } else {
            p.x = p.ox;
            p.y = p.oy;
          }

          // Subtle connecting data lines near pointer
          if (!reducedMotion && ptr.active && i % 4 === 0) {
            const dPtr = Math.hypot(p.x - ptr.x, p.y - ptr.y);
            if (dPtr < 95) {
              ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - dPtr / 95) * 0.35})`;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(ptr.x, ptr.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        }
      } else {
        // EFFECT 02: ASCII Matrix Mode
        ctx.fillStyle = reducedMotion ? '#090B0E' : 'rgba(9, 11, 14, 0.22)';
        ctx.fillRect(0, 0, width, height);

        ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace';
        const chars = '01{}[]<>:=+-/\\AP#$_';
        const ptr = pointerRef.current;

        for (let i = 0; i < asciiColumns.length; i += 1) {
          const col = asciiColumns[i];
          const char = chars[(tick + i * 7) % chars.length];
          const nearPointer = ptr.active && Math.hypot(col.x - ptr.x, col.y - ptr.y) < 75;

          ctx.fillStyle = nearPointer
            ? '#F3F5F8'
            : i % 4 === 0
            ? '#E08A3C'
            : '#34D399';
          ctx.fillText(char, col.x, col.y);

          if (!reducedMotion) {
            col.y += col.speed * 3.2;
            if (col.y > height + 16) col.y = -12;
          }
        }

        // Center telemetry plate
        ctx.fillStyle = 'rgba(9, 11, 14, 0.88)';
        ctx.fillRect(width / 2 - 122, height / 2 - 46, 244, 92);
        ctx.strokeStyle = 'rgba(224, 138, 60, 0.7)';
        ctx.strokeRect(width / 2 - 122, height / 2 - 46, 244, 92);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#34D399';
        ctx.font = '600 10px ui-monospace, monospace';
        ctx.fillText('SYSTEM_TELEMETRY // LIVE', width / 2, height / 2 - 20);
        ctx.fillStyle = '#F3F5F8';
        ctx.font = '700 22px ui-monospace, monospace';
        ctx.fillText('ANKIT.PAL', width / 2, height / 2 + 8);
        ctx.fillStyle = '#E08A3C';
        ctx.font = '10px ui-monospace, monospace';
        ctx.fillText(
          ASCII_TOKENS[Math.floor(tick / 45) % ASCII_TOKENS.length],
          width / 2,
          height / 2 + 30
        );
        ctx.textAlign = 'start';
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, reducedMotion]);

  return (
    <div className="relative overflow-hidden rounded-sm border border-[#242C38] bg-[#090B0E] shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#242C38] bg-[#11151C] px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-[#8E99A8]">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#34D399]" />
          {mode === 'particle'
            ? 'CANVAS // PARTICLE MONOGRAM'
            : 'CANVAS // ASCII MATRIX TELEMETRY'}
        </span>
        <span className="text-[#E08A3C]">
          {reducedMotion ? 'STATIC' : 'INTERACTIVE'}
        </span>
      </div>
      <canvas
        ref={canvasRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="block h-[330px] w-full cursor-crosshair sm:h-[380px]"
        aria-label="Interactive Ankit Pal particle portrait and ASCII matrix visualization"
      />
      <div className="flex items-center justify-between border-t border-[#242C38] bg-[#11151C]/90 px-3.5 py-2 font-mono text-[10px] text-[#8E99A8]">
        <span>
          {mode === 'particle'
            ? 'Sweep pointer across canvas to displace AP nodes'
            : 'Streaming verified Java & Spring Boot stack tokens'}
        </span>
        <span className="text-[#34D399]">JVM · SPRING · AWS</span>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 03: Ordered 4x4 Bayer Dither Burst Shockwave
// ----------------------------------------------------------------------------
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function DitherBurstSection({ sectionRef }) {
  const { reducedMotion } = useContext(UIContext);
  const canvasRef = useRef(null);
  const wavesRef = useRef([]);
  const [burstCount, setBurstCount] = useState(0);

  const fireBurst = useCallback((nx = 0.5, ny = 0.5) => {
    setBurstCount((c) => c + 1);
    wavesRef.current.push({
      nx,
      ny,
      radius: 0,
      alpha: 1,
      color: wavesRef.current.length % 2 === 0 ? '#E08A3C' : '#34D399',
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(260, rect.width);
      height = Math.max(180, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    wavesRef.current = [
      { nx: 0.5, ny: 0.5, radius: 60, alpha: 0.65, color: '#E08A3C' },
    ];

    const cell = 6;
    const draw = () => {
      ctx.fillStyle = '#090B0E';
      ctx.fillRect(0, 0, width, height);

      const maxDim = Math.hypot(width, height) * 0.65;

      if (!reducedMotion) {
        wavesRef.current.forEach((w) => {
          w.radius += 5.5;
          w.alpha = Math.max(0, 1 - w.radius / maxDim);
        });
        wavesRef.current = wavesRef.current.filter((w) => w.alpha > 0.02);
      }

      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const px = c * cell + cell / 2;
          const py = r * cell + cell / 2;
          const threshold = (BAYER_4X4[r & 3][c & 3] + 0.5) / 16;

          let intensity = 0.08;
          let activeColor = '#161B24';

          for (let i = 0; i < wavesRef.current.length; i += 1) {
            const w = wavesRef.current[i];
            const dist = Math.hypot(px - w.nx * width, py - w.ny * height);
            const band = Math.exp(-Math.pow((dist - w.radius) / 34, 2));
            const contrib = band * w.alpha * 1.15;
            if (contrib > intensity) {
              intensity = contrib;
              activeColor = w.color;
            }
          }

          if (intensity > threshold) {
            ctx.fillStyle = activeColor;
            ctx.fillRect(c * cell, r * cell, cell - 1, cell - 1);
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, burstCount]);

  return (
    <section
      ref={sectionRef}
      data-effect="03 // Ordered 4x4 Bayer Dither Burst"
      className="relative border-t border-[#242C38] py-16"
    >
      <InspectBadge
        number="03"
        name="Dither Burst"
        api="Ordered 4x4 Bayer Matrix / Canvas2D"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E08A3C]">
              02 // Throughput & Cache-Hit Visualizer
            </p>
            <h2 className="mt-2 font-serif text-2xl text-[#F3F5F8] sm:text-3xl">
              Ordered Bayer Dither Shockwave
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#8E99A8] sm:text-sm">
              Click anywhere on the plate to emit a 4×4 Bayer dither ripple in
              copper and emerald—visualizing request bursts, cache hits, and
              batch-processing sync waves.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-[#8E99A8]">
              SYNC PULSES: <strong className="text-[#34D399]">{burstCount}</strong>
            </span>
            <button
              type="button"
              onClick={() =>
                fireBurst(0.25 + Math.random() * 0.5, 0.3 + Math.random() * 0.4)
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#E08A3C]/60 bg-[#E08A3C]/15 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F3F5F8] transition hover:bg-[#E08A3C] hover:text-[#090B0E]"
            >
              <Icon name="zap" className="h-3.5 w-3.5" />
              Trigger Burst
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-sm border border-[#242C38] bg-[#090B0E]">
          <canvas
            ref={canvasRef}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              fireBurst(
                (e.clientX - rect.left) / rect.width,
                (e.clientY - rect.top) / rect.height
              );
            }}
            className="block h-[200px] w-full cursor-pointer sm:h-[230px]"
            aria-label="Interactive Bayer dither shockwave canvas"
          />
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-sm border border-[#242C38] bg-[#090B0E]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
            CLICK SURFACE TO EMIT DITHER SHOCKWAVE · 4×4 BAYER THRESHOLD
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 05: 4-Layer 3D Exploded View (Click-to-Shuffle & Drag-to-Top)
// ----------------------------------------------------------------------------
const ARCHITECTURE_LAYERS = [
  {
    id: '01',
    title: 'API & Integration Gateway',
    accent: '#E08A3C',
    icon: 'shield',
    summary:
      'Production-grade REST APIs built with Java, Spring Boot, Spring MVC, Spring Security, and Feign Client for reliable inter-service communication.',
    responsibilities: [
      'Design and maintain production-grade REST APIs for enterprise workforce management',
      'Enforce Spring Security boundaries, request validation, and structured exception handling',
      'Implement Feign Client-based integrations for seamless internal and external service calls',
    ],
    techTags: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Feign Client', 'REST APIs'],
    useCases: ['DEX Workbench API Surface', 'Enterprise Service Gateway'],
  },
  {
    id: '02',
    title: 'Core Workforce & Sync Services',
    accent: '#34D399',
    icon: 'cpu',
    summary:
      'Modular microservice business logic powering employee allocation, staffing workflows, multithreaded batch processing, and automated scheduler jobs.',
    responsibilities: [
      'Build microservice modules supporting employee allocation, staffing, and project workflows',
      'Develop batch-processing solutions to handle large employee datasets efficiently',
      'Engineer scheduler-based services with retry mechanisms and logging for automated syncs',
    ],
    techTags: ['Microservices', 'Batch Processing', 'Scheduler Jobs', 'Multithreading', 'Agile Delivery'],
    useCases: ['DEX Workbench Allocation Engine', 'Automated Sync Schedulers'],
  },
  {
    id: '03',
    title: 'External Cloud & Enterprise Bridges',
    accent: '#F59E0B',
    icon: 'server',
    summary:
      'Cross-enterprise connectivity bridging SuccessFactors OData APIs, Microsoft Graph API for SharePoint, and secure AWS S3 document pipelines.',
    responsibilities: [
      'Integrate SuccessFactors OData APIs to synchronize employee, allocation, and project data',
      'Connect Microsoft Graph API and SharePoint for automated, secure resume retrieval',
      'Develop AWS S3 integration for secure document upload, storage, and retrieval workflows',
    ],
    techTags: ['SuccessFactors OData API', 'Microsoft Graph API', 'SharePoint', 'AWS S3'],
    useCases: ['SuccessFactors Workforce Sync', 'Resume Synchronization Service', 'S3 Document Store'],
  },
  {
    id: '04',
    title: 'Persistence & Performance Engine',
    accent: '#38BDF8',
    icon: 'database',
    summary:
      'High-efficiency relational persistence using PostgreSQL, MySQL, Hibernate/JPA, Spring Data JPA, SQL query optimization, and caching mechanisms.',
    responsibilities: [
      'Optimize PostgreSQL and MySQL queries to improve API response times and reduce DB load',
      'Implement caching mechanisms to eliminate repetitive database operations',
      'Build JPA/Hibernate persistence layers and repository implementations for large datasets',
    ],
    techTags: ['PostgreSQL', 'MySQL', 'Hibernate', 'JPA', 'Spring Data JPA', 'Caching', 'Query Tuning'],
    useCases: ['DEX Workbench Large-Dataset Queries', 'Cached Employee Search'],
  },
];

function ExplodedViewSection({ sectionRef }) {
  const { reducedMotion } = useContext(UIContext);
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const [explodeDepth, setExplodeDepth] = useState(65);
  const [stageTilt, setStageTilt] = useState({ x: 0, y: 0 });
  const [shuffleAnim, setShuffleAnim] = useState(null);
  const [dragState, setDragState] = useState(null);
  const [justLandedIdx, setJustLandedIdx] = useState(null);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const flashLanded = useCallback((layerIdx) => {
    setJustLandedIdx(layerIdx);
    const t = setTimeout(() => setJustLandedIdx(null), 600);
    timersRef.current.push(t);
  }, []);

  const triggerShuffleUp = useCallback(
    (layerIdx, fromSlot) => {
      if (fromSlot <= 0 || shuffleAnim || dragState?.isDragging) return;

      if (reducedMotion) {
        setOrder((prev) => [layerIdx, ...prev.filter((id) => id !== layerIdx)]);
        flashLanded(layerIdx);
        return;
      }

      // Stage 1: Glide laterally outward + elevation halo
      setShuffleAnim({ layerIdx, phase: 'pull-out', fromSlot });

      const t1 = setTimeout(() => {
        // Stage 2: Sweep onto top slot with spring settle
        setOrder((prev) => [layerIdx, ...prev.filter((id) => id !== layerIdx)]);
        setShuffleAnim({ layerIdx, phase: 'sweep-in', fromSlot });

        const t2 = setTimeout(() => {
          setShuffleAnim(null);
          flashLanded(layerIdx);
        }, 340);
        timersRef.current.push(t2);
      }, 240);

      timersRef.current.push(t1);
    },
    [shuffleAnim, dragState, reducedMotion, flashLanded]
  );

  const slotStepY = reducedMotion ? 44 : 38 + (explodeDepth / 100) * 34;
  const slotStepZ = reducedMotion ? 0 : 20 + (explodeDepth / 100) * 46;

  const handleCardPointerDown = (e, layerIdx, slot) => {
    if (shuffleAnim) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragState({
      layerIdx,
      fromSlot: slot,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
      dy: 0,
      isDragging: false,
      previewSlot: slot,
    });
  };

  const handleCardPointerMove = (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    const isDragging = dragState.isDragging || Math.hypot(dx, dy) >= 8;

    let previewSlot = dragState.fromSlot;
    if (isDragging) {
      const deltaSlots = Math.round(dy / Math.max(36, slotStepY));
      previewSlot = Math.max(0, Math.min(3, dragState.fromSlot + deltaSlots));
    }

    setDragState((prev) =>
      prev ? { ...prev, dx, dy, isDragging, previewSlot } : null
    );
  };

  const handleCardPointerUp = (e) => {
    if (!dragState) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const { layerIdx, fromSlot, isDragging, previewSlot } = dragState;
    setDragState(null);

    if (!isDragging) {
      if (fromSlot > 0) triggerShuffleUp(layerIdx, fromSlot);
      return;
    }

    if (previewSlot !== fromSlot) {
      setOrder((prev) => {
        const filtered = prev.filter((id) => id !== layerIdx);
        filtered.splice(previewSlot, 0, layerIdx);
        return filtered;
      });
      flashLanded(layerIdx);
    }
  };

  const getVisualSlot = (layerIdx, actualSlot) => {
    if (!dragState || !dragState.isDragging) return actualSlot;
    if (dragState.layerIdx === layerIdx) return actualSlot;
    const { fromSlot, previewSlot } = dragState;
    if (fromSlot === previewSlot) return actualSlot;
    if (previewSlot < fromSlot) {
      if (actualSlot >= previewSlot && actualSlot < fromSlot) return actualSlot + 1;
    } else if (actualSlot > fromSlot && actualSlot <= previewSlot) {
      return actualSlot - 1;
    }
    return actualSlot;
  };

  const topLayer = ARCHITECTURE_LAYERS[order[0]];
  const showDropZone =
    dragState?.isDragging &&
    dragState.fromSlot > 0 &&
    (dragState.dy < -14 || dragState.previewSlot === 0);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      data-effect="05 // 3D Exploded View (Click-Shuffle & Drag-to-Top)"
      className="relative border-t border-[#242C38] py-20"
    >
      <InspectBadge
        number="05"
        name="3D Exploded View"
        api="4-Layer 3D Deck / Shuffle + Pointer Drag"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#34D399]">
              03 // Interactive Backend Architecture
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8] sm:text-4xl">
              4-Layer Enterprise Stack
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8E99A8]">
              Click any lower layer to watch it shuffle smoothly upward, or
              press and drag any card directly to the top slot to inspect it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2.5 rounded-sm border border-[#242C38] bg-[#11151C] px-3 py-2 font-mono text-[11px] text-[#8E99A8]">
              <span className="uppercase tracking-wider">Depth</span>
              <input
                type="range"
                min={0}
                max={100}
                value={explodeDepth}
                disabled={reducedMotion}
                onChange={(e) => setExplodeDepth(Number(e.target.value))}
                className="w-24 accent-[#E08A3C]"
                aria-label="Explode depth"
              />
            </label>
            <button
              type="button"
              disabled={Boolean(shuffleAnim)}
              onClick={() => triggerShuffleUp(order[1], 1)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#E08A3C]/60 bg-[#E08A3C]/15 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F3F5F8] transition hover:bg-[#E08A3C] hover:text-[#090B0E] disabled:opacity-50"
            >
              <Icon name="arrow-up" className="h-3.5 w-3.5" />
              Shuffle Next Up
            </button>
            <button
              type="button"
              disabled={Boolean(shuffleAnim)}
              onClick={() => {
                setOrder([0, 1, 2, 3]);
                flashLanded(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#242C38] bg-[#11151C] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#8E99A8] transition hover:border-[#F3F5F8]/40 hover:text-[#F3F5F8]"
            >
              <Icon name="rotate-ccw" className="h-3.5 w-3.5" />
              Reset Stack
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* 3D Depth Stack Stage */}
          <div
            onPointerMove={(e) => {
              if (reducedMotion || dragState?.isDragging) return;
              const rect = e.currentTarget.getBoundingClientRect();
              setStageTilt({
                x: (e.clientX - rect.left) / rect.width - 0.5,
                y: (e.clientY - rect.top) / rect.height - 0.5,
              });
            }}
            onPointerLeave={() => setStageTilt({ x: 0, y: 0 })}
            className="relative flex min-h-[460px] flex-col items-center justify-start overflow-visible rounded-sm border border-[#242C38] bg-[#11151C]/65 px-4 pt-12 pb-10 sm:min-h-[520px] lg:col-span-7"
            style={{ perspective: '1400px' }}
          >
            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
              <Icon name="layers" className="h-3.5 w-3.5 text-[#E08A3C]" />
              <span>Click Lower Card to Shuffle · Press &amp; Drag to Top</span>
            </div>

            <div
              className="relative mt-6 h-[340px] w-full max-w-[390px] sm:h-[380px]"
              style={{
                transformStyle: 'preserve-3d',
                transform: reducedMotion
                  ? 'none'
                  : `rotateX(${10 - stageTilt.y * 8}deg) rotateY(${stageTilt.x * 10}deg)`,
                transition: dragState?.isDragging ? 'none' : 'transform 0.35s ease-out',
              }}
            >
              {/* Magnetic Landing Zone */}
              <div
                className={`pointer-events-none absolute -top-3 left-0 right-0 z-10 flex h-[148px] items-center justify-center rounded-sm border-2 border-dashed transition-all duration-200 ${
                  showDropZone
                    ? dragState?.previewSlot === 0
                      ? 'border-[#34D399] bg-[#34D399]/10 opacity-100 shadow-[0_0_30px_rgba(52,211,153,0.22)]'
                      : 'border-[#E08A3C]/70 bg-[#E08A3C]/5 opacity-80'
                    : 'border-transparent opacity-0'
                }`}
              >
                <span className="rounded-sm bg-[#090B0E]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#34D399]">
                  DROP HERE TO PROMOTE TO TOP
                </span>
              </div>

              {order.map((layerIdx, actualSlot) => {
                const layer = ARCHITECTURE_LAYERS[layerIdx];
                const isTop = actualSlot === 0;
                const isDragged =
                  dragState?.isDragging && dragState.layerIdx === layerIdx;
                const isShufflingThis = shuffleAnim?.layerIdx === layerIdx;
                const isLanded = justLandedIdx === layerIdx;
                const visualSlot = getVisualSlot(layerIdx, actualSlot);

                let tx = 0;
                let ty = visualSlot * slotStepY;
                let tz = -visualSlot * slotStepZ;
                let rotX = reducedMotion ? 0 : 8 - visualSlot * 1.5;
                let rotY = 0;
                let rotZ = 0;
                let scale = 1 - visualSlot * 0.032;
                let zIndex = 30 - visualSlot * 5;

                if (shuffleAnim) {
                  if (isShufflingThis && shuffleAnim.phase === 'pull-out') {
                    tx = 135;
                    ty = actualSlot * slotStepY - 12;
                    tz = 65;
                    rotZ = 5;
                    scale = 1.04;
                    zIndex = 45;
                  } else if (isShufflingThis && shuffleAnim.phase === 'sweep-in') {
                    tx = 0;
                    ty = 0;
                    tz = 30;
                    rotZ = 0;
                    scale = 1.02;
                    zIndex = 50;
                  } else if (
                    shuffleAnim.phase === 'pull-out' &&
                    actualSlot < shuffleAnim.fromSlot
                  ) {
                    ty += 12;
                  }
                }

                if (isDragged && dragState) {
                  tx = dragState.dx;
                  ty = dragState.fromSlot * slotStepY + dragState.dy;
                  tz = 90;
                  rotZ = reducedMotion
                    ? 0
                    : Math.max(-8, Math.min(8, dragState.dx * 0.04));
                  rotY = reducedMotion
                    ? 0
                    : Math.max(-12, Math.min(12, dragState.dx * 0.06));
                  rotX = 0;
                  scale = 1.05;
                  zIndex = 60;
                }

                return (
                  <div
                    key={layer.id}
                    onPointerDown={(e) => handleCardPointerDown(e, layerIdx, actualSlot)}
                    onPointerMove={handleCardPointerMove}
                    onPointerUp={handleCardPointerUp}
                    onPointerCancel={handleCardPointerUp}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && actualSlot > 0) {
                        e.preventDefault();
                        triggerShuffleUp(layerIdx, actualSlot);
                      }
                    }}
                    className={`group absolute top-0 left-0 right-0 select-none touch-none rounded-sm border bg-[#11151C]/95 p-4 text-left backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#E08A3C] ${
                      isDragged
                        ? 'cursor-grabbing'
                        : isTop
                        ? 'cursor-grab'
                        : 'cursor-pointer hover:-translate-y-1'
                    }`}
                    style={{
                      zIndex,
                      transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
                      transition: isDragged
                        ? 'none'
                        : shuffleAnim?.phase === 'pull-out'
                        ? 'transform 240ms cubic-bezier(0.32, 0.72, 0, 1), box-shadow 240ms ease, border-color 240ms ease'
                        : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease',
                      borderColor:
                        isDragged || isLanded
                          ? layer.accent
                          : isTop
                          ? `${layer.accent}CC`
                          : '#242C38',
                      boxShadow: isDragged
                        ? `0 28px 50px rgba(0,0,0,0.75), 0 0 0 1px ${layer.accent}, 0 0 28px ${layer.accent}40`
                        : isLanded
                        ? `0 18px 36px rgba(0,0,0,0.65), 0 0 0 2px ${layer.accent}, 0 0 24px ${layer.accent}55`
                        : isTop
                        ? `0 20px 40px rgba(0,0,0,0.6), 0 0 18px ${layer.accent}20`
                        : '0 12px 26px rgba(0,0,0,0.5)',
                    }}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-sm"
                      style={{ backgroundColor: layer.accent }}
                    />

                    {isDragged && dragState && (
                      <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#34D399]/60 bg-[#090B0E]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#34D399] shadow-lg">
                        {dragState.previewSlot === 0 && dragState.fromSlot > 0
                          ? '↑ Moving to Top Slot'
                          : `Target: Depth ${dragState.previewSlot + 1}`}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                        <Icon
                          name="grip"
                          className="h-3.5 w-3.5 text-[#8E99A8] group-hover:text-[#F3F5F8]"
                        />
                        <span style={{ color: layer.accent }} className="font-bold">
                          LAYER {layer.id}
                        </span>
                      </div>
                      <span
                        className={`rounded-sm px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest ${
                          isTop
                            ? 'border border-[#34D399]/50 bg-[#34D399]/15 text-[#34D399]'
                            : 'border border-[#242C38] bg-[#090B0E] text-[#8E99A8]'
                        }`}
                      >
                        {isTop ? 'TOP · ACTIVE' : `DEPTH ${actualSlot + 1}`}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <h3 className="font-serif text-lg text-[#F3F5F8] sm:text-xl">
                        {layer.title}
                      </h3>
                      <span style={{ color: layer.accent }}>
                        <Icon name={layer.icon} className="h-4 w-4 shrink-0" />
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {layer.techTags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-[#242C38] bg-[#090B0E]/90 px-2 py-0.5 font-mono text-[10px] text-[#8E99A8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {!isTop && !isDragged && (
                      <div className="mt-2.5 flex items-center justify-between border-t border-[#242C38] pt-2 font-mono text-[9px] uppercase tracking-wider text-[#8E99A8] opacity-75 transition-opacity group-hover:text-[#E08A3C] group-hover:opacity-100">
                        <span>Click to shuffle up · Drag to top</span>
                        <Icon name="arrow-up" className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right-hand Synchronized Architectural Inspector */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              {order.map((layerIdx, slot) => {
                const l = ARCHITECTURE_LAYERS[layerIdx];
                const isTop = slot === 0;
                return (
                  <button
                    key={l.id}
                    type="button"
                    disabled={Boolean(shuffleAnim)}
                    onClick={() => {
                      if (slot > 0) triggerShuffleUp(layerIdx, slot);
                    }}
                    className={`rounded-sm border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                      isTop
                        ? 'border-[#E08A3C] bg-[#E08A3C]/15 text-[#F3F5F8] font-semibold'
                        : 'border-[#242C38] bg-[#11151C] text-[#8E99A8] hover:border-[#F3F5F8]/40 hover:text-[#F3F5F8]'
                    }`}
                  >
                    {l.id} · {l.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="rounded-sm border border-[#242C38] bg-[#11151C] p-6">
              <div className="flex items-center justify-between border-b border-[#242C38] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                  <span style={{ color: topLayer.accent }}>
                    <Icon name={topLayer.icon} className="h-4 w-4" />
                  </span>
                  <span style={{ color: topLayer.accent }}>
                    LAYER {topLayer.id} // TOP SLOT
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase text-[#34D399]">
                  INSPECTING
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl text-[#F3F5F8]">
                {topLayer.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E99A8]">
                {topLayer.summary}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#E08A3C]">
                  Key Responsibilities
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#8E99A8]">
                  {topLayer.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: topLayer.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
                  Verified Tech Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {topLayer.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-[#242C38] bg-[#090B0E] px-2.5 py-1 font-mono text-[11px] text-[#F3F5F8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#242C38] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E99A8]">
                  Verified Use Cases
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {topLayer.useCases.map((uc) => (
                    <span
                      key={uc}
                      className="rounded-sm border border-[#34D399]/30 bg-[#34D399]/10 px-2.5 py-1 font-mono text-[10px] text-[#34D399]"
                    >
                      {uc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 06: 3D HELICAL SYSTEMS ARCHIVE (AUTO-ROTATING + PERSONAL PROJECTS)
// ----------------------------------------------------------------------------
const CUSTOM_PROJECTS_STORAGE_KEY = 'ankit_portfolio_custom_projects_v1';

const DEFAULT_ARCHIVE_PROJECTS = [
  {
    id: 'dex-workbench',
    kind: 'enterprise',
    badge: 'Enterprise · Verified',
    title: 'DEX Workbench',
    year: 'ALTIMETRIK',
    summary:
      'Workforce allocation, staffing management, employee search & project assignment backend.',
    problem:
      'Enterprise staffing teams needed unified, responsive backend workflows to search employees, manage allocations, and handle project assignments across large datasets without database bottlenecks.',
    approach:
      'Built Spring Boot microservice modules with dynamic filtering and allocation-processing logic, integrated SuccessFactors OData APIs via Feign Client, added caching, tuned PostgreSQL queries, and wired AWS S3 for secure document handling.',
    proof:
      'Production-ready workforce allocation and staffing backend used across enterprise teams, delivering improved API response times, reduced database overhead, and stronger reliability via structured exception handling, validation, and logging.',
    stack: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Feign Client',
      'SuccessFactors OData API',
      'AWS S3',
    ],
    repoUrl: PROFILE.github,
    isCustom: false,
  },
  {
    id: 'resume-sync',
    kind: 'enterprise',
    badge: 'Enterprise · Verified',
    title: 'Resume Synchronization Service',
    year: 'ALTIMETRIK',
    summary:
      'Automated SharePoint-to-backend resume ingestion scheduler with retry & fault-tolerant logging.',
    problem:
      'Manual resume downloads and ingestion from SharePoint repositories created operational friction and delayed employee profile updates.',
    approach:
      'Developed a Spring Boot scheduler-based service integrated with Microsoft Graph API for secure document retrieval, backed by retry mechanisms, exception handling, and detailed operational logging.',
    proof:
      'Automated end-to-end resume ingestion workflows, reducing manual intervention and improving operational efficiency across enterprise staffing operations.',
    stack: ['Java', 'Spring Boot', 'Microsoft Graph API', 'SharePoint', 'Scheduler Jobs'],
    repoUrl: PROFILE.github,
    isCustom: false,
  },
  {
    id: 'rate-limiter-lab',
    kind: 'personal',
    badge: 'Personal Build · Template Slot',
    title: 'Distributed API Rate Limiter',
    year: 'PERSONAL LAB',
    summary:
      'Token-bucket & sliding-window throttling middleware designed for burst-heavy Spring Boot REST gateways.',
    problem:
      'High-traffic REST APIs require deterministic throttling to protect downstream databases and third-party OData/Graph quotas during sudden spikes.',
    approach:
      'Template slot ready for your GitHub repo: showcases token-bucket & sliding-window filters, thread-safe counters, and Spring Security integration.',
    proof:
      'Template slot linked to github.com/ankitpal26 — use "+ Add Personal Project" or replace this slot with your exact repo URL and benchmarks.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Caching', 'Multithreading'],
    repoUrl: PROFILE.github,
    isCustom: false,
  },
  {
    id: 'async-batch-pipeline',
    kind: 'personal',
    badge: 'Personal Build · Template Slot',
    title: 'Async Batch Document Pipeline',
    year: 'PERSONAL LAB',
    summary:
      'Multi-threaded CSV & document ingestion engine streaming chunked jobs to PostgreSQL & AWS S3.',
    problem:
      'Synchronous file uploads and row-by-row inserts stall worker threads and cause timeouts on large enterprise payloads.',
    approach:
      'Template slot ready for your GitHub repo: demonstrates chunked batch processing, multithreaded executor pools, PostgreSQL batch writes, and AWS S3 archival.',
    proof:
      'Template slot linked to github.com/ankitpal26 — swap in your real repository link and throughput notes anytime.',
    stack: ['Java', 'Spring Boot', 'Batch Processing', 'AWS S3', 'PostgreSQL'],
    repoUrl: PROFILE.github,
    isCustom: false,
  },
  {
    id: 'zero-trust-rbac',
    kind: 'personal',
    badge: 'Personal Build · Template Slot',
    title: 'Zero-Trust Auth & RBAC Microservice',
    year: 'PERSONAL LAB',
    summary:
      'Stateless Spring Security authentication service with granular role guards and JPA audit trails.',
    problem:
      'Distributed microservices need consistent role-based access control and verifiable audit trails without coupling session state.',
    approach:
      'Template slot ready for your GitHub repo: outlines stateless Spring Security filters, method-level RBAC annotations, and Spring Data JPA audit entities.',
    proof:
      'Template slot linked to github.com/ankitpal26 — ready to link directly to your authentication service repo.',
    stack: ['Java', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'REST APIs'],
    repoUrl: PROFILE.github,
    isCustom: false,
  },
  {
    id: 'feign-mesh-lab',
    kind: 'personal',
    badge: 'Personal Build · Template Slot',
    title: 'Order & Inventory Feign Mesh',
    year: 'PERSONAL LAB',
    summary:
      'Decoupled microservices playground demonstrating Feign Client resilience, circuit fallback, and SQL indexing.',
    problem:
      'Inter-service calls in microservice architectures can cascade failures when downstream services slow down or become unavailable.',
    approach:
      'Template slot ready for your GitHub repo: demonstrates declarative Feign Client communication, graceful fallbacks, and indexed MySQL/Hibernate queries.',
    proof:
      'Template slot linked to github.com/ankitpal26 — ready to showcase your live microservices repository.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'Feign Client', 'MySQL', 'Hibernate'],
    repoUrl: PROFILE.github,
    isCustom: false,
  },
];

const SPEED_MAP = {
  slow: { label: 'Slow', degPerSec: 7 },
  cruise: { label: 'Cruise', degPerSec: 16 },
  fast: { label: 'Fast', degPerSec: 30 },
};

function HelicalArchiveSection({
  sectionRef,
  projects,
  onSelectProject,
  onOpenAddModal,
}) {
  const { reducedMotion } = useContext(UIContext);
  const [filter, setFilter] = useState('all'); // 'all' | 'enterprise' | 'personal'
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedKey, setSpeedKey] = useState('cruise');
  const [direction, setDirection] = useState(1); // 1 or -1
  const [isHovered, setIsHovered] = useState(false);
  const [angle, setAngle] = useState(0);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const targetAngleRef = useRef(null);
  const dragRef = useRef({
    dragging: false,
    startX: 0,
    lastX: 0,
    startAngle: 0,
    moved: false,
  });

  const filteredProjects = useMemo(() => {
    if (filter === 'enterprise') {
      return projects.filter((p) => p.kind === 'enterprise');
    }
    if (filter === 'personal') {
      return projects.filter((p) => p.kind === 'personal');
    }
    return projects;
  }, [projects, filter]);

  // Reset jump target when filter changes
  useEffect(() => {
    targetAngleRef.current = null;
  }, [filter]);

  // Continuous 60fps auto-rotation + smooth drag momentum + rail jump easing
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!dragRef.current.dragging) {
        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) < 0.25) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            angleRef.current += diff * Math.min(1, dt * 7);
          }
          setAngle(angleRef.current);
        } else if (Math.abs(velocityRef.current) > 0.05) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.92;
          setAngle(angleRef.current);
        } else if (isPlaying && !isHovered) {
          const degPerSec = SPEED_MAP[speedKey].degPerSec;
          angleRef.current += degPerSec * direction * dt;
          setAngle(angleRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isHovered, speedKey, direction, reducedMotion]);

  const handlePointerDown = (e) => {
    targetAngleRef.current = null;
    velocityRef.current = 0;
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      lastX: e.clientX,
      startAngle: angleRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging) return;
    const dxTotal = e.clientX - dragRef.current.startX;
    const dxStep = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    if (Math.abs(dxTotal) > 6) {
      dragRef.current.moved = true;
    }
    angleRef.current = dragRef.current.startAngle + dxTotal * 0.42;
    velocityRef.current = dxStep * 0.35;
    setAngle(angleRef.current);
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  const jumpToCard = (idx) => {
    const count = Math.max(1, filteredProjects.length);
    const theta = idx * (360 / count);
    const desired = -theta;
    // Choose shortest angular path from current angle
    const current = angleRef.current;
    const delta = ((((desired - current) % 360) + 540) % 360) - 180;
    const nextTarget = current + delta;
    if (reducedMotion) {
      angleRef.current = nextTarget;
      setAngle(nextTarget);
    } else {
      targetAngleRef.current = nextTarget;
    }
  };

  const effectivelyOrbiting = !reducedMotion && isPlaying && !isHovered;

  return (
    <section
      id="archive"
      ref={sectionRef}
      data-effect="06 // 3D Helical Systems Archive (Auto-Rotating)"
      className="relative border-t border-[#242C38] py-20"
    >
      <InspectBadge
        number="06"
        name="3D Helical Archive"
        api="Auto-Orbit rAF / 3D Helix + localStorage"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E08A3C]">
              04 // Active Proof of Work &amp; Personal Builds
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8] sm:text-4xl">
              3D Helical Systems Archive
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8E99A8]">
              Continuously orbiting 3D helix showcasing verified enterprise
              systems alongside personal backend builds. Hover any card to pause,
              drag horizontally to scrub, or add your own GitHub projects live.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-[#E08A3C] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#090B0E] transition hover:bg-[#F3F5F8] lg:self-auto"
          >
            <Icon name="plus" className="h-4 w-4" />
            <span>Add Personal Project</span>
          </button>
        </div>

        {/* Controls Bar */}
        <div className="mb-6 flex flex-col justify-between gap-3 rounded-sm border border-[#242C38] bg-[#11151C] p-3 lg:flex-row lg:items-center">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
            {[
              { id: 'all', label: `All Systems (${projects.length})` },
              {
                id: 'enterprise',
                label: `Enterprise Verified (${
                  projects.filter((p) => p.kind === 'enterprise').length
                })`,
              },
              {
                id: 'personal',
                label: `Personal Projects (${
                  projects.filter((p) => p.kind === 'personal').length
                })`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-sm px-3 py-1.5 uppercase tracking-wider transition ${
                  filter === tab.id
                    ? 'bg-[#E08A3C] text-[#090B0E] font-semibold'
                    : 'bg-[#090B0E] text-[#8E99A8] hover:text-[#F3F5F8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Orbit Telemetry & Playback Controls */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            {/* Live Telemetry Pill */}
            <span className="inline-flex items-center gap-2 rounded-sm border border-[#242C38] bg-[#090B0E] px-2.5 py-1.5 text-[10px] uppercase tracking-widest">
              <span
                className={`h-2 w-2 rounded-full ${
                  effectivelyOrbiting
                    ? 'bg-[#34D399] animate-pulse'
                    : 'bg-[#E08A3C]'
                }`}
              />
              <span className={effectivelyOrbiting ? 'text-[#34D399]' : 'text-[#8E99A8]'}>
                {reducedMotion
                  ? 'REDUCED MOTION'
                  : effectivelyOrbiting
                  ? 'AUTO-ORBITING'
                  : isHovered && isPlaying
                  ? 'HOVER PAUSED'
                  : 'PAUSED'}
              </span>
            </span>

            {/* Play / Pause */}
            <button
              type="button"
              disabled={reducedMotion}
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#242C38] bg-[#161B24] px-3 py-1.5 uppercase tracking-wider text-[#F3F5F8] transition hover:border-[#E08A3C] disabled:opacity-40"
            >
              <Icon name={isPlaying ? 'pause' : 'play'} className="h-3.5 w-3.5 text-[#E08A3C]" />
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            {/* Speed Selector */}
            <div className="inline-flex rounded-sm border border-[#242C38] bg-[#090B0E] p-0.5">
              {Object.entries(SPEED_MAP).map(([key, cfg]) => (
                <button
                  key={key}
                  type="button"
                  disabled={reducedMotion}
                  onClick={() => setSpeedKey(key)}
                  className={`rounded-sm px-2 py-1 text-[10px] uppercase tracking-wider transition disabled:opacity-40 ${
                    speedKey === key
                      ? 'bg-[#161B24] text-[#34D399] font-semibold'
                      : 'text-[#8E99A8] hover:text-[#F3F5F8]'
                  }`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>

            {/* Reverse Direction */}
            <button
              type="button"
              disabled={reducedMotion}
              onClick={() => setDirection((d) => d * -1)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#242C38] bg-[#161B24] px-2.5 py-1.5 uppercase tracking-wider text-[#8E99A8] transition hover:border-[#34D399] hover:text-[#F3F5F8] disabled:opacity-40"
              title="Reverse orbit direction"
            >
              <Icon name="reverse" className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reverse</span>
            </button>
          </div>
        </div>

        {/* 3D Helical Stage (or Accessible Grid in Reduced Motion) */}
        {reducedMotion ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProject(item)}
                className="flex flex-col justify-between rounded-sm border border-[#242C38] bg-[#11151C] p-5 text-left transition hover:border-[#E08A3C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
                    <span
                      className={
                        item.kind === 'enterprise' ? 'text-[#34D399]' : 'text-[#E08A3C]'
                      }
                    >
                      {item.badge}
                    </span>
                    <span className="text-[#8E99A8]">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl text-[#F3F5F8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#8E99A8]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#242C38] pt-3 font-mono text-[11px] text-[#34D399]">
                  <span>Inspect Dossier</span>
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden rounded-sm border border-[#242C38] bg-[#11151C]/50 active:cursor-grabbing select-none touch-pan-y sm:h-[460px]"
            style={{ perspective: '1300px' }}
          >
            {/* Subtle Center Axis Guide */}
            <div
              className="pointer-events-none absolute top-6 bottom-6 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#242C38] to-transparent"
              aria-hidden="true"
            />

            <div
              className="relative h-64 w-60 sm:w-64"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateZ(-160px) rotateY(${angle}deg)`,
              }}
            >
              {filteredProjects.map((item, idx) => {
                const count = Math.max(1, filteredProjects.length);
                const theta = idx * (360 / count);
                const yPitch = (idx - (count - 1) / 2) * 20;
                const radius = count <= 2 ? 200 : count <= 4 ? 250 : 295;
                const isEnterprise = item.kind === 'enterprise';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onClick={() => {
                      if (!dragRef.current.moved) {
                        onSelectProject(item);
                      }
                    }}
                    className="group absolute inset-0 flex flex-col justify-between rounded-sm border border-[#242C38] bg-[#161B24]/95 p-5 text-left shadow-2xl transition-colors hover:border-[#E08A3C]"
                    style={{
                      transform: `rotateY(${theta}deg) translateZ(${radius}px) translateY(${yPitch}px)`,
                      backfaceVisibility: 'visible',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-widest">
                        <span
                          className={`rounded-sm border px-1.5 py-0.5 ${
                            isEnterprise
                              ? 'border-[#34D399]/40 bg-[#34D399]/10 text-[#34D399]'
                              : 'border-[#E08A3C]/40 bg-[#E08A3C]/10 text-[#E08A3C]'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <span className="text-[#8E99A8]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-lg leading-snug text-[#F3F5F8] transition-colors group-hover:text-[#E08A3C]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#8E99A8]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#242C38] pt-3 font-mono text-[10px] uppercase tracking-wider text-[#34D399]">
                      <span>Open Dossier</span>
                      <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quick Card Index Rail (Mobile & Keyboard Jump) */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {filteredProjects.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToCard(idx)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#242C38] bg-[#11151C] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8E99A8] transition hover:border-[#E08A3C] hover:text-[#F3F5F8]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  item.kind === 'enterprise' ? 'bg-[#34D399]' : 'bg-[#E08A3C]'
                }`}
              />
              <span>
                {String(idx + 1).padStart(2, '0')} · {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 07: Liquid Distortion Visual Showcase (SVG feTurbulence)
// ----------------------------------------------------------------------------
const LIQUID_MODULES = [
  {
    id: 'liq-odata',
    label: 'PIPELINE 01 // ENTERPRISE DATA SYNC',
    title: 'SuccessFactors OData + AWS S3 → Spring Boot Core',
    caption:
      'Hover or sweep across the blueprint to ripple the SVG displacement field. Visualizes real-time workforce allocation syncing, PostgreSQL tuning, and secure S3 storage.',
    accent: '#E08A3C',
    diagramText: 'ODATA ⇄ SPRING ⇄ S3',
  },
  {
    id: 'liq-graph',
    label: 'PIPELINE 02 // AUTOMATED INGESTION',
    title: 'Microsoft Graph API + SharePoint → Scheduler Engine',
    caption:
      'Automated SharePoint resume retrieval backed by retry policies, structured exception handling, and operational logging.',
    accent: '#34D399',
    diagramText: 'SHAREPOINT → GRAPH → DB',
  },
];

function LiquidDistortionSection({ sectionRef }) {
  const { reducedMotion } = useContext(UIContext);
  const [turbulence, setTurbulence] = useState({ freq: 0.012, scale: 0 });
  const decayTimer = useRef(null);

  const exciteLiquid = (intensity = 24) => {
    if (reducedMotion) return;
    setTurbulence({
      freq: 0.014 + Math.random() * 0.016,
      scale: intensity,
    });
    clearTimeout(decayTimer.current);
    decayTimer.current = setTimeout(() => {
      setTurbulence({ freq: 0.012, scale: 0 });
    }, 300);
  };

  useEffect(() => {
    if (reducedMotion) {
      setTurbulence({ freq: 0.012, scale: 0 });
      return;
    }
    const onScroll = () => exciteLiquid(10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(decayTimer.current);
    };
  }, [reducedMotion]);

  return (
    <section
      id="lab"
      ref={sectionRef}
      data-effect="07 // Liquid Distortion (SVG feTurbulence)"
      className="relative border-t border-[#242C38] py-20"
    >
      <InspectBadge
        number="07"
        name="Liquid Distortion"
        api="SVG feTurbulence + feDisplacementMap"
      />
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="liquid-distortion-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={`${turbulence.freq} ${turbulence.freq * 1.4}`}
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={reducedMotion ? 0 : turbulence.scale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#34D399]">
            05 // Integration Data Flows
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8] sm:text-4xl">
            Liquid Distortion Pipeline Blueprints
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {LIQUID_MODULES.map((mod) => (
            <div
              key={mod.id}
              onPointerMove={() => exciteLiquid(26)}
              onPointerEnter={() => exciteLiquid(30)}
              className="rounded-sm border border-[#242C38] bg-[#11151C] p-6"
            >
              <div
                className="relative mb-5 flex h-48 items-center justify-center overflow-hidden rounded-sm border border-[#242C38] bg-[#090B0E]"
                style={{
                  filter: reducedMotion ? 'none' : 'url(#liquid-distortion-filter)',
                }}
              >
                <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
                  <rect width="400" height="180" fill="#090B0E" />
                  <circle
                    cx="200"
                    cy="90"
                    r="58"
                    fill="none"
                    stroke={mod.accent}
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="200"
                    cy="90"
                    r="34"
                    fill={mod.accent}
                    fillOpacity="0.14"
                  />
                  <line
                    x1="32"
                    y1="90"
                    x2="368"
                    y2="90"
                    stroke="#F3F5F8"
                    strokeOpacity="0.2"
                    strokeDasharray="4 6"
                  />
                  <text
                    x="200"
                    y="94"
                    textAnchor="middle"
                    fill="#F3F5F8"
                    fontSize="12"
                    fontFamily="ui-monospace, monospace"
                    letterSpacing="2.5"
                  >
                    {mod.diagramText}
                  </text>
                </svg>
              </div>
              <p
                className="font-mono text-[10px] uppercase tracking-widest"
                style={{ color: mod.accent }}
              >
                {mod.label}
              </p>
              <h3 className="mt-1.5 font-serif text-xl text-[#F3F5F8] sm:text-2xl">
                {mod.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#8E99A8]">
                {mod.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 08: Multi-Domain Image Accordion (4 Engineering Pillars)
// ----------------------------------------------------------------------------
const ENGINEERING_PILLARS = [
  {
    num: '01',
    title: 'Enterprise Microservices',
    badge: 'JAVA · SPRING BOOT · REST',
    body: 'Designing and maintaining production-grade REST APIs, Spring Security boundaries, and modular microservice architectures for workforce allocation, staffing, and project workflows.',
    accent: '#E08A3C',
  },
  {
    num: '02',
    title: 'Third-Party Integrations',
    badge: 'ODATA · MS GRAPH · FEIGN · S3',
    body: 'Bridging enterprise ecosystems seamlessly—synchronizing SuccessFactors OData APIs, automating SharePoint resume ingestion via Microsoft Graph API, and managing secure AWS S3 document pipelines.',
    accent: '#34D399',
  },
  {
    num: '03',
    title: 'Database & Caching Optimization',
    badge: 'POSTGRESQL · MYSQL · JPA · CACHE',
    body: 'Tuning PostgreSQL & MySQL queries, optimizing JPA/Hibernate repositories, implementing caching layers, and building multithreaded batch & scheduler jobs for large employee datasets.',
    accent: '#F3F5F8',
  },
  {
    num: '04',
    title: 'Personal Backend Labs',
    badge: 'GITHUB · @ANKITPAL26',
    body: 'Exploring distributed rate limiting, async document ingestion pipelines, stateless RBAC security patterns, and Feign microservice resilience in public repositories.',
    accent: '#8E99A8',
  },
];

function ImageAccordionSection({ sectionRef }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      ref={sectionRef}
      data-effect="08 // Multi-Domain Image Accordion"
      className="relative border-t border-[#242C38] py-20"
    >
      <InspectBadge
        number="08"
        name="Image Accordion"
        api="Fluid Flex-Grow Multi-Domain Showcase"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E08A3C]">
            06 // Core Engineering Pillars
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8] sm:text-4xl">
            Four Domains of Backend Execution
          </h2>
        </div>

        <div className="flex flex-col gap-3 md:h-[330px] md:flex-row">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <button
                key={pillar.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative flex flex-col justify-between overflow-hidden rounded-sm border p-5 text-left transition-all duration-500 ${
                  isOpen
                    ? 'border-[#E08A3C] bg-[#161B24] md:flex-[3.2]'
                    : 'border-[#242C38] bg-[#11151C] hover:border-[#8E99A8] md:flex-[1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span style={{ color: pillar.accent }}>{pillar.num}</span>
                  {isOpen && (
                    <span className="rounded-sm border border-[#242C38] bg-[#090B0E] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#8E99A8]">
                      {pillar.badge}
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <h3 className="font-serif text-xl text-[#F3F5F8] sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed text-[#8E99A8] transition-opacity duration-300 ${
                      isOpen ? 'opacity-100' : 'md:hidden opacity-80'
                    }`}
                  >
                    {pillar.body}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 09: Before / After Architecture Comparison Slider
// ----------------------------------------------------------------------------
function BeforeAfterSection({ sectionRef }) {
  const [split, setSplit] = useState(50);
  const trackRef = useRef(null);
  const dragging = useRef(false);

  const updateSplit = (clientX) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section
      ref={sectionRef}
      data-effect="09 // Before / After Comparison Slider"
      className="relative border-t border-[#242C38] py-20"
    >
      <InspectBadge
        number="09"
        name="Before / After Slider"
        api="Clip-Path Split / Pointer Drag"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#34D399]">
              07 // Operational Impact
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8] sm:text-4xl">
              Architecture &amp; Throughput Transformation
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#8E99A8]">
              Drag the vertical divider to compare unindexed queries and manual
              syncs against cached Spring Boot microservices and automated
              schedulers.
            </p>
          </div>
          <span className="font-mono text-xs text-[#8E99A8]">
            SPLIT: {Math.round(split)}%
          </span>
        </div>

        <div
          ref={trackRef}
          onPointerDown={(e) => {
            dragging.current = true;
            updateSplit(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging.current) updateSplit(e.clientX);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerLeave={() => {
            dragging.current = false;
          }}
          className="relative h-[320px] w-full cursor-ew-resize overflow-hidden rounded-sm border border-[#242C38] bg-[#11151C] select-none touch-none sm:h-[340px]"
        >
          {/* AFTER */}
          <div className="absolute inset-0 flex flex-col justify-between bg-[#161B24] p-6 sm:p-10">
            <div className="flex justify-end">
              <span className="rounded-sm border border-[#34D399] bg-[#34D399]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
                AFTER // CACHED SERVICES &amp; AUTOMATED SCHEDULERS
              </span>
            </div>
            <div className="ml-auto max-w-md text-right">
              <h3 className="font-serif text-2xl text-[#F3F5F8] sm:text-3xl">
                Cached Spring Boot &amp; Tuned PostgreSQL
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#8E99A8] sm:text-sm">
                <li>• Automated Scheduler + MS Graph sync with retries &amp; logging</li>
                <li>• Optimized PostgreSQL/MySQL queries + caching layers</li>
                <li>• Unified SuccessFactors OData + AWS S3 microservices</li>
              </ul>
            </div>
          </div>

          {/* BEFORE */}
          <div
            className="absolute inset-0 flex flex-col justify-between bg-[#090B0E] p-6 sm:p-10"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <div>
              <span className="rounded-sm border border-[#242C38] bg-[#11151C] px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#8E99A8]">
                BEFORE // UNINDEXED QUERIES &amp; MANUAL SYNC
              </span>
            </div>
            <div className="max-w-md">
              <h3 className="font-serif text-2xl text-[#8E99A8] sm:text-3xl">
                Manual Document Sync &amp; Uncached Load
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#8E99A8]/80 sm:text-sm">
                <li>• Manual SharePoint resume downloads &amp; ingestion</li>
                <li>• Repetitive uncached SQL queries on large datasets</li>
                <li>• Siloed HR, staffing, and document repositories</li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#E08A3C]"
            style={{ left: `${split}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E08A3C] bg-[#090B0E] text-[#E08A3C] shadow-lg">
              <Icon name="move-h" className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// EFFECT 10: 3D Parallax Career & Education Timeline
// ----------------------------------------------------------------------------
const CAREER_TIMELINE = [
  {
    period: 'ONGOING',
    tag: 'PERSONAL BACKEND ARCHITECTURE & OPEN-SOURCE BUILDS',
    title: 'GitHub Systems Lab (@ankitpal26)',
    desc: 'Building and refining personal backend patterns around distributed rate limiting, async batch pipelines, Spring Security RBAC, and Feign microservice resilience.',
    active: true,
  },
  {
    period: 'JUL 2024 – PRESENT',
    tag: 'ASSOCIATE SOFTWARE ENGINEER · ALTIMETRIK INDIA PVT LTD',
    title: 'Production Java Microservices & Enterprise Integrations',
    desc: 'Developing production-grade Java & Spring Boot REST APIs for workforce management; integrating SuccessFactors OData APIs, Feign Client, and AWS S3; building batch-processing and scheduler services; optimizing PostgreSQL/MySQL queries and caching in Agile sprints.',
    active: true,
  },
  {
    period: 'OCT 2023 – JUN 2024',
    tag: 'SOFTWARE ENGINEER INTERN · ALTIMETRIK INDIA PVT LTD',
    title: 'Backend Foundations & Persistence Engineering',
    desc: 'Assisted in Java & Spring Boot backend development; built JPA/Hibernate persistence layers and repositories; wrote and optimized PostgreSQL SQL queries; supported API integrations, debugging, testing, code reviews, and production support.',
    active: false,
  },
  {
    period: '2022',
    tag: 'B.TECH (COMPUTER SCIENCE ENGINEERING)',
    title: 'Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh',
    desc: 'Graduated with a Bachelor of Technology in Computer Science Engineering, establishing core foundations in algorithms, relational databases, and software engineering.',
    active: false,
  },
];

function ParallaxTimelineSection({ sectionRef }) {
  const { reducedMotion } = useContext(UIContext);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <section
      id="timeline"
      ref={sectionRef}
      data-effect="10 // 3D Parallax Career & Education Timeline"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
        });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative overflow-hidden border-t border-[#242C38] py-20"
    >
      <InspectBadge
        number="10"
        name="3D Parallax Timeline"
        api="Mouse-Reactive Multi-Depth Perspective"
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-20 transition-transform duration-300 ease-out"
        style={{
          transform: reducedMotion
            ? 'none'
            : `translate3d(${tilt.x * -22}px, ${tilt.y * -22}px, 0)`,
        }}
        aria-hidden="true"
      >
        <div className="mx-auto h-full max-w-5xl border-x border-dashed border-[#242C38]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E08A3C]">
            08 // Career &amp; Education Arc
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8] sm:text-4xl">
            From AKTU to Enterprise Production
          </h2>
        </div>

        <div className="relative space-y-6 border-l border-[#242C38] pl-6 sm:pl-10">
          {CAREER_TIMELINE.map((m, idx) => (
            <div
              key={m.period}
              className={`relative rounded-sm border p-5 transition-transform duration-300 ease-out ${
                m.active
                  ? 'border-[#E08A3C]/60 bg-[#161B24]/95'
                  : 'border-[#242C38] bg-[#11151C]/90'
              }`}
              style={{
                transform: reducedMotion
                  ? 'none'
                  : `translate3d(${tilt.x * (10 + idx * 4)}px, ${
                      tilt.y * (8 + idx * 3)
                    }px, 0)`,
              }}
            >
              <span
                className={`absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2 bg-[#090B0E] sm:-left-[47px] ${
                  m.active ? 'border-[#34D399]' : 'border-[#E08A3C]'
                }`}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                <span className={m.active ? 'text-[#34D399]' : 'text-[#E08A3C]'}>
                  {m.period}
                </span>
                <span className="text-[#8E99A8]">{m.tag}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl text-[#F3F5F8]">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E99A8]">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// Case Study Modal (Problem / Approach / Proof / Stack + Remove Custom)
// ----------------------------------------------------------------------------
function CaseStudyModal({ item, onClose, onRemoveCustom }) {
  const [tab, setTab] = useState('problem');

  useEffect(() => {
    setTab('problem');
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="w-full max-w-2xl rounded-sm border border-[#242C38] bg-[#11151C] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#242C38] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
              <span
                className={`rounded-sm border px-2 py-0.5 ${
                  item.kind === 'enterprise'
                    ? 'border-[#34D399]/40 bg-[#34D399]/10 text-[#34D399]'
                    : 'border-[#E08A3C]/40 bg-[#E08A3C]/10 text-[#E08A3C]'
                }`}
              >
                {item.badge}
              </span>
              <span className="text-[#8E99A8]">{item.year}</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl text-[#F3F5F8]">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="rounded-sm border border-[#242C38] p-1.5 text-[#8E99A8] hover:border-[#E08A3C] hover:text-[#F3F5F8]"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-b border-[#242C38] pb-3 font-mono text-xs">
          {[
            { id: 'problem', label: '01 Problem' },
            { id: 'approach', label: '02 Approach' },
            { id: 'proof', label: '03 Proof' },
            { id: 'stack', label: '04 Stack' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-sm px-3 py-1.5 transition ${
                tab === t.id
                  ? 'bg-[#E08A3C] text-[#090B0E] font-semibold'
                  : 'bg-[#090B0E] text-[#8E99A8] hover:text-[#F3F5F8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5 min-h-[120px] text-sm leading-relaxed text-[#F3F5F8]">
          {tab === 'problem' && <p className="text-[#8E99A8]">{item.problem}</p>}
          {tab === 'approach' && <p className="text-[#8E99A8]">{item.approach}</p>}
          {tab === 'proof' && (
            <div className="rounded-sm border border-[#34D399]/35 bg-[#090B0E] p-4 font-mono text-xs leading-relaxed text-[#34D399]">
              {item.proof}
            </div>
          )}
          {tab === 'stack' && (
            <div className="flex flex-wrap gap-2">
              {item.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-1 font-mono text-xs text-[#F3F5F8]"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#242C38] pt-4">
          <a
            href={item.repoUrl || PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#E08A3C] hover:underline"
          >
            <Icon name="github" className="h-4 w-4" />
            <span>View on GitHub</span>
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>

          {item.isCustom && (
            <button
              type="button"
              onClick={() => {
                onRemoveCustom(item.id);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-red-500/40 bg-red-500/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-red-400 hover:bg-red-500/20"
            >
              <Icon name="trash" className="h-3.5 w-3.5" />
              <span>Remove Custom Entry</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Add Personal Project Modal (Persisted to localStorage)
// ----------------------------------------------------------------------------
function AddProjectModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    title: '',
    repoUrl: PROFILE.github,
    summary: '',
    stack: 'Java, Spring Boot, PostgreSQL',
    problem: '',
    approach: '',
    proof: '',
  });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const stackArr = form.stack
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAdd({
      id: `custom-${Date.now()}`,
      kind: 'personal',
      badge: 'Personal Build · Custom',
      title: form.title.trim(),
      year: 'PERSONAL',
      summary: form.summary.trim(),
      problem: form.problem.trim() || 'Personal engineering exploration.',
      approach: form.approach.trim() || 'Implemented with clean Java/Spring Boot architecture.',
      proof: form.proof.trim() || `Published at ${form.repoUrl || PROFILE.github}`,
      stack: stackArr.length > 0 ? stackArr : ['Java', 'Spring Boot'],
      repoUrl: form.repoUrl.trim() || PROFILE.github,
      isCustom: true,
    });

    setForm({
      title: '',
      repoUrl: PROFILE.github,
      summary: '',
      stack: 'Java, Spring Boot, PostgreSQL',
      problem: '',
      approach: '',
      proof: '',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Add Personal Project"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#242C38] bg-[#11151C] p-6 shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#242C38] pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#E08A3C]">
              3D HELICAL ARCHIVE // LOCALSTORAGE PERSISTENCE
            </p>
            <h3 className="mt-1 font-serif text-2xl text-[#F3F5F8]">
              Add Personal Project
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add project modal"
            className="rounded-sm border border-[#242C38] p-1.5 text-[#8E99A8] hover:border-[#E08A3C] hover:text-[#F3F5F8]"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Event-Driven Notification Service"
                className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
                GitHub Repo URL
              </label>
              <input
                type="url"
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                placeholder="https://github.com/ankitpal26/..."
                className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
              One-Line Summary *
            </label>
            <input
              type="text"
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Concise summary shown on the 3D helix card"
              className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
              Stack Tags (comma-separated)
            </label>
            <input
              type="text"
              value={form.stack}
              onChange={(e) => setForm({ ...form, stack: e.target.value })}
              className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
                Problem
              </label>
              <textarea
                rows={3}
                value={form.problem}
                onChange={(e) => setForm({ ...form, problem: e.target.value })}
                placeholder="What problem does it solve?"
                className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-xs text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
                Approach
              </label>
              <textarea
                rows={3}
                value={form.approach}
                onChange={(e) => setForm({ ...form, approach: e.target.value })}
                placeholder="Architecture & key design choices"
                className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-xs text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
                Proof / Outcome
              </label>
              <textarea
                rows={3}
                value={form.proof}
                onChange={(e) => setForm({ ...form, proof: e.target.value })}
                placeholder="Verified results or live demo notes"
                className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-xs text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-[#242C38] px-4 py-2 font-mono text-xs uppercase text-[#8E99A8] hover:text-[#F3F5F8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-[#E08A3C] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#090B0E] hover:bg-[#F3F5F8]"
            >
              <Icon name="plus" className="h-3.5 w-3.5" />
              Add to 3D Helix
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Contact Modal (Pre-filled mailto: to ankitpal28090016@gmail.com)
// ----------------------------------------------------------------------------
function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry for Ankit Pal from ${form.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Ankit Pal"
    >
      <div className="w-full max-w-lg rounded-sm border border-[#242C38] bg-[#11151C] p-6 shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#242C38] pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
              DIRECT CHANNEL // {PROFILE.location}
            </p>
            <h3 className="mt-1 font-serif text-2xl text-[#F3F5F8]">
              Start a Conversation
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="rounded-sm border border-[#242C38] p-1.5 text-[#8E99A8] hover:border-[#E08A3C] hover:text-[#F3F5F8]"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
              Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8E99A8]">
              Message
            </label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share details about the backend role, system architecture challenge, or collaboration..."
              className="mt-1.5 w-full rounded-sm border border-[#242C38] bg-[#090B0E] px-3 py-2 text-sm text-[#F3F5F8] focus:border-[#E08A3C] focus:outline-none"
            />
          </div>

          {sent && (
            <div className="flex items-center gap-2 rounded-sm border border-[#34D399]/40 bg-[#34D399]/10 px-3 py-2 font-mono text-xs text-[#34D399]">
              <Icon name="check" className="h-4 w-4" />
              Opened your email client addressed to {PROFILE.email}.
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-[#242C38] px-4 py-2 font-mono text-xs uppercase text-[#8E99A8] hover:text-[#F3F5F8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-[#E08A3C] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#090B0E] hover:bg-[#F3F5F8]"
            >
              <Icon name="send" className="h-3.5 w-3.5" />
              Send Email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// MAIN APPLICATION
// ----------------------------------------------------------------------------
export default function App() {
  const [inspectMode, setInspectMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [heroMode, setHeroMode] = useState('particle');
  const [activeViewportEffect, setActiveViewportEffect] = useState(
    '01 // Particle Portrait (AP Monogram)'
  );
  const [customProjects, setCustomProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const sectionRefs = useRef([]);

  // Load persisted custom projects from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_PROJECTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCustomProjects(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Respect OS reduced-motion preference on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setReducedMotion(true);
      }
    }
  }, []);

  // Track active effect in viewport for Inspect HUD
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const label = entry.target.getAttribute('data-effect');
            if (label) setActiveViewportEffect(label);
          }
        });
      },
      { threshold: 0.35 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const allProjects = useMemo(
    () => [...DEFAULT_ARCHIVE_PROJECTS, ...customProjects],
    [customProjects]
  );

  const handleAddCustomProject = (proj) => {
    setCustomProjects((prev) => {
      const next = [...prev, proj];
      try {
        localStorage.setItem(CUSTOM_PROJECTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleRemoveCustomProject = (id) => {
    setCustomProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(CUSTOM_PROJECTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const registerSection = (idx) => (el) => {
    sectionRefs.current[idx] = el;
  };

  const handleCopy = (key, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <UIContext.Provider value={{ inspectMode, reducedMotion }}>
      <div className="min-h-screen bg-[#090B0E] text-[#F3F5F8] antialiased selection:bg-[#E08A3C] selection:text-[#090B0E]">
        {/* Global SVG Gooey Filter for Venom Buttons */}
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id="venom-goo-global">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>

        {/* STICKY TOP NAVIGATION HUD */}
        <header className="sticky top-0 z-40 border-b border-[#242C38] bg-[#090B0E]/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="flex items-center gap-2.5 text-left"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#E08A3C]/70 bg-[#11151C] font-mono text-xs font-bold text-[#E08A3C]">
                  AP
                </span>
                <div>
                  <span className="block font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F3F5F8]">
                    AP // SYS
                  </span>
                  <span className="hidden sm:block font-mono text-[10px] text-[#34D399]">
                    ● ANKIT PAL · BANGALORE
                  </span>
                </div>
              </button>
            </div>

            {/* Section Links */}
            <nav className="hidden items-center gap-5 font-mono text-[11px] uppercase tracking-wider text-[#8E99A8] lg:flex">
              {[
                { id: 'hero', label: 'Hero' },
                { id: 'architecture', label: 'Architecture' },
                { id: 'archive', label: 'Archive' },
                { id: 'lab', label: 'Lab' },
                { id: 'timeline', label: 'Timeline' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="transition hover:text-[#E08A3C]"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Live HUD Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setInspectMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
                  inspectMode
                    ? 'border-[#E08A3C] bg-[#E08A3C]/15 text-[#E08A3C]'
                    : 'border-[#242C38] bg-[#11151C] text-[#8E99A8] hover:text-[#F3F5F8]'
                }`}
              >
                <Icon name={inspectMode ? 'eye' : 'eye-off'} className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Inspect Effects</span>
              </button>

              <button
                type="button"
                onClick={() => setReducedMotion((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
                  reducedMotion
                    ? 'border-[#34D399] bg-[#34D399]/15 text-[#34D399]'
                    : 'border-[#242C38] bg-[#11151C] text-[#8E99A8] hover:text-[#F3F5F8]'
                }`}
              >
                <Icon
                  name={reducedMotion ? 'pause' : 'activity'}
                  className="h-3.5 w-3.5"
                />
                <span className="hidden sm:inline">Reduced Motion</span>
              </button>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#E08A3C] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#090B0E] transition hover:bg-[#F3F5F8]"
              >
                <Icon name="mail" className="h-3.5 w-3.5" />
                <span>Contact</span>
              </button>
            </div>
          </div>

          {inspectMode && (
            <div className="border-t border-[#E08A3C]/30 bg-[#E08A3C]/10 px-4 py-1.5">
              <div className="mx-auto flex max-w-6xl items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#E08A3C] sm:px-2">
                <span className="flex items-center gap-2">
                  <Icon name="compass" className="h-3 w-3" />
                  IN VIEWPORT:{' '}
                  <strong className="text-[#F3F5F8]">{activeViewportEffect}</strong>
                </span>
                <span className="hidden sm:inline text-[#34D399]">
                  10/10 EFFECTS INSTRUMENTED
                </span>
              </div>
            </div>
          )}
        </header>

        {/* HERO (EFFECTS 01, 02, 04) */}
        <section
          id="hero"
          ref={registerSection(0)}
          data-effect={
            heroMode === 'particle'
              ? '01 // Particle Portrait (AP Monogram)'
              : '02 // ASCII Matrix Mode (Backend Telemetry)'
          }
          className="relative py-16 sm:py-24"
        >
          <InspectBadge
            number={heroMode === 'particle' ? '01' : '02'}
            name={heroMode === 'particle' ? 'Particle Portrait' : 'ASCII Matrix Mode'}
            api="HTML5 Canvas2D / Pointer Physics"
          />

          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
                <Icon name="map-pin" className="h-3 w-3" />
                <span>Bangalore, IN · 2+ Yrs Java &amp; Spring Boot</span>
              </div>

              <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F3F5F8] sm:text-5xl lg:text-6xl">
                Ankit Pal — Scalable Enterprise Systems.
              </h1>

              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#E08A3C]">
                {PROFILE.role}
              </p>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#8E99A8] sm:text-base">
                {PROFILE.summary}
              </p>

              {/* Mode Switcher: Particle Portrait vs ASCII Matrix */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-sm border border-[#242C38] bg-[#11151C] p-1 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => setHeroMode('particle')}
                    className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 transition ${
                      heroMode === 'particle'
                        ? 'bg-[#F3F5F8] text-[#090B0E] font-semibold'
                        : 'text-[#8E99A8] hover:text-[#F3F5F8]'
                    }`}
                  >
                    <Icon name="sparkles" className="h-3.5 w-3.5" />
                    Particle Portrait
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroMode('ascii')}
                    className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 transition ${
                      heroMode === 'ascii'
                        ? 'bg-[#E08A3C] text-[#090B0E] font-semibold'
                        : 'text-[#8E99A8] hover:text-[#F3F5F8]'
                    }`}
                  >
                    <Icon name="terminal" className="h-3.5 w-3.5" />
                    ASCII Matrix Mode
                  </button>
                </div>
              </div>

              {/* Effect 04: Venom Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="relative">
                  <VenomButton onClick={() => setContactOpen(true)}>
                    <span>Start a Conversation</span>
                    <Icon name="arrow-up-right" className="h-4 w-4" />
                  </VenomButton>
                  {inspectMode && (
                    <span className="pointer-events-none absolute -bottom-5 left-0 font-mono text-[9px] uppercase tracking-wider text-[#E08A3C]">
                      #04 Venom Button (Gooey + Magnetic)
                    </span>
                  )}
                </div>
                <VenomButton
                  variant="secondary"
                  onClick={() => scrollToSection('archive')}
                >
                  <Icon name="layers" className="h-3.5 w-3.5" />
                  <span>Explore 3D Archive</span>
                </VenomButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroPortraitCanvas mode={heroMode} />
            </div>
          </div>

          {/* Verified Technical Skill Matrix */}
          <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-3 rounded-sm border border-[#242C38] bg-[#11151C]/75 p-4 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((grp) => (
                <div key={grp.label} className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#E08A3C]">
                    {grp.label}
                  </p>
                  <p className="font-mono text-xs leading-relaxed text-[#8E99A8]">
                    {grp.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EFFECT 03: Dither Burst */}
        <DitherBurstSection sectionRef={registerSection(1)} />

        {/* EFFECT 05: 4-Layer 3D Exploded View */}
        <ExplodedViewSection sectionRef={registerSection(2)} />

        {/* EFFECT 06: Auto-Rotating 3D Helical Systems Archive */}
        <HelicalArchiveSection
          sectionRef={registerSection(3)}
          projects={allProjects}
          onSelectProject={(item) => setSelectedProject(item)}
          onOpenAddModal={() => setAddModalOpen(true)}
        />

        {/* EFFECT 07: Liquid Distortion */}
        <LiquidDistortionSection sectionRef={registerSection(4)} />

        {/* EFFECT 08: Multi-Domain Image Accordion */}
        <ImageAccordionSection sectionRef={registerSection(5)} />

        {/* EFFECT 09: Before / After Comparison Slider */}
        <BeforeAfterSection sectionRef={registerSection(6)} />

        {/* EFFECT 10: 3D Parallax Timeline */}
        <ParallaxTimelineSection sectionRef={registerSection(7)} />

        {/* VERIFIED LINKS & DIRECT CONTACT FOOTER */}
        <footer
          id="contact"
          className="border-t border-[#242C38] bg-[#11151C]/65 py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#34D399]">
                  Verified Public Links &amp; Direct Contact
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#F3F5F8]">
                  Let&apos;s Build Reliable Backend Systems
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#8E99A8]">
                  Based in {PROFILE.location}. Open to discussing Java, Spring
                  Boot, microservices architecture, and enterprise backend
                  engineering.
                </p>
                <div className="mt-6">
                  <VenomButton onClick={() => setContactOpen(true)}>
                    <Icon name="mail" className="h-4 w-4" />
                    <span>Open Contact Modal</span>
                  </VenomButton>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-7">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-sm border border-[#242C38] bg-[#090B0E] p-4 transition hover:border-[#E08A3C]"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#F3F5F8]">
                    <span className="flex items-center gap-2">
                      <Icon name="linkedin" className="h-4 w-4 text-[#E08A3C]" />
                      LinkedIn
                    </span>
                    <Icon
                      name="arrow-up-right"
                      className="h-3.5 w-3.5 text-[#8E99A8] group-hover:text-[#E08A3C]"
                    />
                  </div>
                  <span className="mt-3 truncate font-mono text-[11px] text-[#8E99A8]">
                    linkedin.com/in/ankit-pal-0004101b7
                  </span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-sm border border-[#242C38] bg-[#090B0E] p-4 transition hover:border-[#E08A3C]"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#F3F5F8]">
                    <span className="flex items-center gap-2">
                      <Icon name="github" className="h-4 w-4 text-[#E08A3C]" />
                      GitHub
                    </span>
                    <Icon
                      name="arrow-up-right"
                      className="h-3.5 w-3.5 text-[#8E99A8] group-hover:text-[#E08A3C]"
                    />
                  </div>
                  <span className="mt-3 truncate font-mono text-[11px] text-[#8E99A8]">
                    github.com/ankitpal26
                  </span>
                </a>

                <div className="flex flex-col justify-between rounded-sm border border-[#242C38] bg-[#090B0E] p-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#F3F5F8]">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-2 hover:text-[#E08A3C]"
                    >
                      <Icon name="mail" className="h-4 w-4 text-[#34D399]" />
                      Email
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      aria-label="Copy email address"
                      className="rounded-sm border border-[#242C38] p-1 text-[#8E99A8] hover:border-[#34D399] hover:text-[#34D399]"
                    >
                      <Icon
                        name={copiedKey === 'email' ? 'check' : 'copy'}
                        className="h-3.5 w-3.5"
                      />
                    </button>
                  </div>
                  <span className="mt-3 truncate font-mono text-[11px] text-[#8E99A8]">
                    {PROFILE.email}
                  </span>
                </div>

                <div className="flex flex-col justify-between rounded-sm border border-[#242C38] bg-[#090B0E] p-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#F3F5F8]">
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 hover:text-[#E08A3C]"
                    >
                      <Icon name="phone" className="h-4 w-4 text-[#34D399]" />
                      Phone
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phone)}
                      aria-label="Copy phone number"
                      className="rounded-sm border border-[#242C38] p-1 text-[#8E99A8] hover:border-[#34D399] hover:text-[#34D399]"
                    >
                      <Icon
                        name={copiedKey === 'phone' ? 'check' : 'copy'}
                        className="h-3.5 w-3.5"
                      />
                    </button>
                  </div>
                  <span className="mt-3 font-mono text-[11px] text-[#8E99A8]">
                    {PROFILE.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#242C38] pt-6 font-mono text-[11px] text-[#8E99A8] sm:flex-row">
              <span>ANKIT PAL // JAVA BACKEND DEVELOPER · BANGALORE, INDIA</span>
              <span>SELF-CONTAINED REACT MVP · ZERO EXTERNAL ICON LIBRARIES</span>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <CaseStudyModal
          item={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRemoveCustom={handleRemoveCustomProject}
        />
        <AddProjectModal
          open={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onAdd={handleAddCustomProject}
        />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </UIContext.Provider>
  );
}
