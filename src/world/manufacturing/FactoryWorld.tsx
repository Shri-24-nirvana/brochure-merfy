'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SimulationState } from '@/types/simulation';
import { CommandExecutionResult } from '@/types/commands';
import { Plus, ZoomOut } from 'lucide-react';

interface FactoryWorldProps {
  state: SimulationState;
  onSelectMachine: (machineId: string) => void;
  selectedMachineId: string | null;
  onQuickReorder?: () => CommandExecutionResult | void;
  onToggleSimulation?: () => void;
  onSetSpeed?: (speed: number) => void;
}

type FlavorType = 'ruby' | 'citrus' | 'blue';
type CapType = 'red' | 'gold' | 'blue';
type MoldType = 'contour' | 'sleek' | 'vintage';
type FizzType = 'still' | 'sparkling' | 'nitro';
type LabelType = 'classic' | 'gold' | 'fruit' | 'organic';

// ==========================================
// 1. VECTOR APEX BEVERAGE BOTTLE (VIEWBOX SCALABLE)
// ==========================================
interface ApexBottleProps {
  fillLevel: number;
  capped: boolean;
  labelled: boolean;
  flavor?: FlavorType;
  capColor?: CapType;
  bottleMold?: MoldType;
  fizzLevel?: FizzType;
  labelStyle?: LabelType;
  glow?: boolean;
  isDragging?: boolean;
}

const ApexBottle: React.FC<ApexBottleProps> = ({
  fillLevel,
  capped,
  labelled,
  flavor = 'ruby',
  capColor = 'red',
  bottleMold = 'contour',
  fizzLevel = 'sparkling',
  labelStyle = 'classic',
  glow = false,
  isDragging = false,
}) => {
  const uidRef = useRef(`b-${Math.random().toString(36).slice(2, 8)}`);
  const uid = uidRef.current;

  const flavorColors = {
    ruby: {
      top: '#FB7185',
      mid: '#E11D48',
      dark: '#9F1239',
      bubble: '#FFE4E6',
      splash: '#FDA4AF',
      labelBand: '#E11D48',
    },
    citrus: {
      top: '#FDE047',
      mid: '#F59E0B',
      dark: '#B45309',
      bubble: '#FEF3C7',
      splash: '#FCD34D',
      labelBand: '#D97706',
    },
    blue: {
      top: '#38BDF8',
      mid: '#0284C7',
      dark: '#0369A1',
      bubble: '#E0F2FE',
      splash: '#7DD3FC',
      labelBand: '#0284C7',
    },
  }[flavor];

  const capPalette = {
    red: { fill: '#E11D48', stroke: '#9F1239', shine: '#FDA4AF' },
    gold: { fill: '#F59E0B', stroke: '#B45309', shine: '#FDE68A' },
    blue: { fill: '#2563EB', stroke: '#1E3A8A', shine: '#93C5FD' },
  }[capColor];

  const contourPath =
    bottleMold === 'sleek'
      ? 'M11 32 C11 26, 15 23, 17 20 L17 14 C17 12, 18 11, 20 11 C22 11, 23 12, 23 14 L23 20 C25 23, 29 26, 29 32 L29 73 C29 77, 26 79, 20 79 C14 79, 11 77, 11 73 Z'
      : bottleMold === 'vintage'
      ? 'M8 38 C8 28, 14 25, 17 20 L17 14 C17 12, 18 11, 20 11 C22 11, 23 12, 23 14 L23 20 C26 25, 32 28, 32 38 L32 70 C32 76, 28 79, 20 79 C12 79, 8 76, 8 70 Z'
      : 'M10 34 C10 26, 15 23, 17 20 L17 14 C17 12, 18 11, 20 11 C22 11, 23 12, 23 14 L23 20 C25 23, 30 26, 30 34 L30 71 C30 76, 27 79, 20 79 C13 79, 10 76, 10 71 Z';

  const liquidSurfaceY = 79 - 61 * (fillLevel / 100);

  return (
    <div
      className={`relative select-none flex flex-col items-center justify-end w-[4.2cqw] h-[19cqh] transition-transform duration-100 ${
        isDragging ? 'scale-110 drop-shadow-xl' : ''
      }`}
    >
      {(glow || fizzLevel === 'nitro') && fillLevel > 0 && (
        <div
          className={`absolute inset-0 rounded-full opacity-50 pointer-events-none ${
            fizzLevel === 'nitro' ? 'bg-cyan-300/40' : 'bg-rose-400/35'
          }`}
        />
      )}

      <svg className="w-full h-full drop-shadow-md overflow-visible" viewBox="0 0 40 82" fill="none">
        <defs>
          <clipPath id={`clip-${uid}`}>
            <path d={contourPath} />
          </clipPath>

          <linearGradient id={`juice-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={flavorColors.top} />
            <stop offset="50%" stopColor={flavorColors.mid} />
            <stop offset="100%" stopColor={flavorColors.dark} />
          </linearGradient>

          <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0F9FF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.78" />
          </linearGradient>

          <linearGradient id={`shine-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d={contourPath}
          fill={`url(#glass-${uid})`}
          stroke={isDragging ? '#6366F1' : '#7DD3FC'}
          strokeWidth={isDragging ? '2.8' : '2.2'}
          strokeLinejoin="round"
        />

        {fillLevel > 0 && (
          <g clipPath={`url(#clip-${uid})`}>
            <rect
              x="6"
              y={liquidSurfaceY}
              width="28"
              height={61 * (fillLevel / 100) + 4}
              fill={`url(#juice-${uid})`}
            />

            <ellipse
              cx="20"
              cy={liquidSurfaceY}
              rx="10.5"
              ry={fizzLevel === 'nitro' ? 3.5 : 2.3}
              fill={fizzLevel === 'nitro' ? '#FFFFFF' : flavorColors.splash}
              opacity={fizzLevel === 'nitro' ? 0.92 : 0.85}
            />

            {fizzLevel !== 'still' && (
              <>
                <circle cx="15" cy={Math.max(36, 74 - fillLevel * 0.35)} r="1.4" fill={flavorColors.bubble} opacity="0.9">
                  <animate attributeName="cy" values="76;36" dur={fizzLevel === 'nitro' ? '0.65s' : '1.4s'} repeatCount="indefinite" />
                </circle>
                <circle cx="24" cy={Math.max(40, 68 - fillLevel * 0.3)} r="1.6" fill={flavorColors.bubble} opacity="0.9">
                  <animate attributeName="cy" values="76;32" dur={fizzLevel === 'nitro' ? '0.8s' : '1.7s'} repeatCount="indefinite" />
                </circle>
                <circle cx="19" cy={Math.max(44, 60 - fillLevel * 0.25)} r="1.2" fill={flavorColors.bubble} opacity="0.85">
                  <animate attributeName="cy" values="72;38" dur={fizzLevel === 'nitro' ? '0.55s' : '1.2s'} repeatCount="indefinite" />
                </circle>
              </>
            )}

            {fizzLevel === 'nitro' && (
              <>
                <circle cx="13" cy="64" r="1.1" fill="#FFFFFF" opacity="0.95">
                  <animate attributeName="cy" values="75;28" dur="0.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="22" cy="58" r="1.3" fill="#FFFFFF" opacity="0.95">
                  <animate attributeName="cy" values="78;30" dur="0.6s" repeatCount="indefinite" />
                </circle>
                <circle cx="26" cy="52" r="1" fill="#FFFFFF" opacity="0.9">
                  <animate attributeName="cy" values="74;26" dur="0.7s" repeatCount="indefinite" />
                </circle>
              </>
            )}
          </g>
        )}

        {labelled && labelStyle === 'classic' && (
          <g>
            <path d="M10.5 44 C10.5 44, 20 46, 29.5 44 L29.5 59 C29.5 59, 20 61, 10.5 59 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
            <path d="M10.5 48 C10.5 48, 20 50, 29.5 48 L29.5 55 C29.5 55, 20 57, 10.5 55 Z" fill={flavorColors.labelBand} />
            <circle cx="20" cy="51.5" r="2.8" fill="#FBBF24" stroke="#D97706" strokeWidth="0.6" />
            <text x="20" y="53" textAnchor="middle" fontSize="3.2" fontWeight="900" fill="#78350F" fontFamily="sans-serif">
              A
            </text>
          </g>
        )}

        {labelled && labelStyle === 'gold' && (
          <g>
            <path d="M10.5 43 C10.5 43, 20 45.5, 29.5 43 L29.5 60 C29.5 60, 20 62.5, 10.5 60 Z" fill={`url(#gold-${uid})`} stroke="#B45309" strokeWidth="0.9" />
            <path d="M10.5 48 C10.5 48, 20 50, 29.5 48 L29.5 54.5 C29.5 54.5, 20 56.5, 10.5 54.5 Z" fill="#78350F" />
            <polygon points="20,48.5 21.4,51.2 24.2,51.5 22,53.3 22.6,56 20,54.6 17.4,56 18,53.3 15.8,51.5 18.6,51.2" fill="#FDE047" />
          </g>
        )}

        {labelled && labelStyle === 'fruit' && (
          <g>
            <path d="M10.5 44 C10.5 44, 20 46, 29.5 44 L29.5 59 C29.5 59, 20 61, 10.5 59 Z" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="0.8" />
            <path d="M10.5 52 C14 48, 25 56, 29.5 51 L29.5 59 C29.5 59, 20 61, 10.5 59 Z" fill="#F43F5E" opacity="0.85" />
            <circle cx="20" cy="51.5" r="3" fill="#E11D48" stroke="#9F1239" strokeWidth="0.6" />
            <path d="M18.5 48.2 Q20 46 21.8 48.2" stroke="#16A34A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          </g>
        )}

        {labelled && labelStyle === 'organic' && (
          <g>
            <path d="M10.5 44 C10.5 44, 20 46, 29.5 44 L29.5 59 C29.5 59, 20 61, 10.5 59 Z" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="0.8" />
            <path d="M10.5 48.5 C10.5 48.5, 20 50.5, 29.5 48.5 L29.5 55 C29.5 55, 20 57, 10.5 55 Z" fill="#10B981" />
            <path d="M20 48 C22.8 48.5, 23.2 53, 20 55 C16.8 53, 17.2 48.5, 20 48 Z" fill="#D1FAE5" stroke="#065F46" strokeWidth="0.6" />
          </g>
        )}

        <path d="M13 34 C13 28, 16 25, 18 22 L18 69 C15 69, 13 66, 13 61 Z" fill={`url(#shine-${uid})`} />

        <rect x="16.5" y="8.5" width="7" height="3.5" rx="1" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.2" />

        {capped ? (
          <g>
            <path d="M15.5 5.5 C15.5 4, 17 3, 20 3 C23 3, 24.5 4, 24.5 5.5 L25 8.5 L15 8.5 Z" fill={capPalette.fill} stroke={capPalette.stroke} strokeWidth="1" />
            <ellipse cx="20" cy="4.5" rx="3" ry="1" fill={capPalette.shine} opacity="0.85" />
          </g>
        ) : (
          <ellipse cx="20" cy="9" rx="3" ry="1" fill="#BAE6FD" />
        )}
      </svg>
    </div>
  );
};

// ==========================================
// 2. PROPORTIONAL BEVERAGE CRATE
// ==========================================
const BeverageCrate: React.FC<{
  flavor?: FlavorType;
  capColor?: CapType;
  fizzLevel?: FizzType;
  labelStyle?: LabelType;
}> = ({ flavor = 'ruby', capColor = 'red', fizzLevel = 'sparkling', labelStyle = 'classic' }) => {
  return (
    <div className="relative select-none w-[12cqw] h-[16cqh]">
      <div className="absolute inset-x-0 bottom-0 h-[11cqh] rounded-xl bg-blue-950 border-2 border-blue-900 shadow-inner" />

      <div className="absolute inset-x-[1cqw] bottom-[2cqh] z-10 flex justify-around items-end pointer-events-none">
        {[0, 1, 2].map(i => (
          <div key={i} className="transform scale-75 origin-bottom">
            <ApexBottle
              fillLevel={100}
              capped={true}
              labelled={true}
              flavor={flavor}
              capColor={capColor}
              fizzLevel={fizzLevel}
              labelStyle={labelStyle}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[8.5cqh] rounded-xl bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 border-2 border-blue-800 shadow-md z-20 flex flex-col items-center justify-center">
        <div className="px-2 py-0.5 bg-blue-900 rounded border border-blue-400/40">
          <span className="text-[12px] text-blue-100 font-black tracking-wider uppercase leading-none">APEX</span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. OVERHEAD FLUID PIPES (VIEWBOX PROPORTIONAL)
// ==========================================
const FactoryConnectedPipes: React.FC<{ flowing: boolean; flavorColor: string }> = ({ flowing, flavorColor }) => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 900 180"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="pipe-chrome-2168" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      <path d="M 40 20 L 840 20" stroke="url(#pipe-chrome-2168)" strokeWidth="10" strokeLinecap="round" />
      <path
        d="M 150 115 L 150 40 Q 150 20 170 20 L 420 20 Q 440 20 440 40 L 440 55"
        fill="none"
        stroke="url(#pipe-chrome-2168)"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <path
        d="M 520 55 L 520 40 Q 520 20 540 20 L 730 20 Q 750 20 750 40 L 750 75"
        fill="none"
        stroke="url(#pipe-chrome-2168)"
        strokeWidth="9"
        strokeLinejoin="round"
      />

      {flowing && (
        <>
          <circle cx="150" cy="70" r="4" fill={flavorColor}>
            <animate attributeName="cy" values="115;40;20" dur="1.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="290" cy="20" r="4" fill={flavorColor}>
            <animate attributeName="cx" values="170;420" dur="1.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="640" cy="20" r="4" fill="#10B981">
            <animate attributeName="cx" values="540;730" dur="1.1s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </svg>
  );
};

// ==========================================
// 4. GPU-ACCELERATED 60FPS CONVEYOR WITH DRAGGABLE BOTTLES
// Uses translate3d on DOM refs so 60fps glides with ZERO per-frame React re-renders
// ==========================================
const getStageForX = (x: number) => {
  if (x >= 76) return 4;
  if (x >= 52) return 3;
  if (x >= 28) return 2;
  return 1;
};

interface BottlingConveyorProps {
  moving: boolean;
  speed: number;
  flavor: FlavorType;
  capColor: CapType;
  bottleMold: MoldType;
  fizzLevel: FizzType;
  labelStyle: LabelType;
  nudgeSignal: { id: number; delta: number } | null;
  onBottleDropAction: (msg: string) => void;
}

const BottlingConveyor: React.FC<BottlingConveyorProps> = ({
  moving,
  speed,
  flavor,
  capColor,
  bottleMold,
  fizzLevel,
  labelStyle,
  nudgeSignal,
  onBottleDropAction,
}) => {
  const initialPositions = [8, 26, 44, 62, 80, 94];
  const positionsRef = useRef<number[]>([...initialPositions]);
  const [stages, setStages] = useState<number[]>(() => initialPositions.map(getStageForX));
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const draggedIdxRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; startPct: number } | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const bottleElRefs = useRef<Array<HTMLDivElement | null>>([]);
  const lastTimeRef = useRef(performance.now());
  const rafRef = useRef<number | null>(null);

  const applyDomTransforms = () => {
    const trackWidth = trackRef.current?.clientWidth || 600;
    positionsRef.current.forEach((pct, i) => {
      const el = bottleElRefs.current[i];
      if (!el) return;
      const px = (pct / 100) * trackWidth;
      el.style.transform = `translate3d(${px}px, 0, 0) translateX(-50%)`;
    });
  };

  useEffect(() => {
    applyDomTransforms();
  }, [draggedIdx]);

  // Manual Floor Pedal step
  useEffect(() => {
    if (!nudgeSignal) return;
    positionsRef.current = positionsRef.current.map(p => {
      let next = (p + nudgeSignal.delta) % 100;
      if (next < 0) next += 100;
      return next;
    });
    applyDomTransforms();
    setStages(positionsRef.current.map(getStageForX));
  }, [nudgeSignal]);

  // 60fps GPU loop
  useEffect(() => {
    const tick = (now: number) => {
      const deltaMs = Math.min(40, now - lastTimeRef.current);
      lastTimeRef.current = now;

      if (moving) {
        const advanceRate = (0.38 * (speed || 1) * deltaMs) / 16.66;
        let stageChanged = false;

        positionsRef.current.forEach((pct, idx) => {
          if (draggedIdxRef.current === idx) return;
          let next = pct + advanceRate;
          if (next > 100) next = 0;
          positionsRef.current[idx] = next;
          const nextStage = getStageForX(next);
          if (nextStage !== stages[idx]) stageChanged = true;
        });

        applyDomTransforms();
        if (stageChanged) {
          setStages(positionsRef.current.map(getStageForX));
        }
      } else {
        applyDomTransforms();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [moving, speed, stages]);

  const handleBottlePointerDown = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    draggedIdxRef.current = idx;
    setDraggedIdx(idx);
    dragStartRef.current = { x: e.clientX, startPct: positionsRef.current[idx] };
  };

  const handleBottlePointerMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (draggedIdxRef.current !== idx || !dragStartRef.current || !trackRef.current) return;
    const trackWidth = trackRef.current.clientWidth || 600;
    const dxPx = e.clientX - dragStartRef.current.x;
    const dxPct = (dxPx / trackWidth) * 100;
    const nextPct = Math.max(2, Math.min(108, dragStartRef.current.startPct + dxPct));
    positionsRef.current[idx] = nextPct;
    applyDomTransforms();
    const s = getStageForX(nextPct);
    setStages(prev => (prev[idx] === s ? prev : prev.map((v, i) => (i === idx ? s : v))));
  };

  const handleBottlePointerUp = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (draggedIdxRef.current !== idx) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer already released
    }
    const finalPct = positionsRef.current[idx];
    if (finalPct > 98) {
      positionsRef.current[idx] = 6;
      onBottleDropAction('⭐ Bottle Delivered to Star Crate!');
    } else if (finalPct < 6) {
      positionsRef.current[idx] = 8;
      onBottleDropAction('♻️ Bottle Reset to Feed Gate');
    } else {
      const stageNames = ['Empty', 'Filling', 'Fizzed & Labelled', 'Sealed & Ready'];
      onBottleDropAction(`Bottle moved to ${stageNames[getStageForX(finalPct) - 1]}`);
    }
    draggedIdxRef.current = null;
    dragStartRef.current = null;
    setDraggedIdx(null);
    applyDomTransforms();
    setStages(positionsRef.current.map(getStageForX));
  };

  const beltDuration = Math.max(0.08, 0.42 / (speed || 1));

  return (
    <div className="relative w-full h-[30cqh] flex items-center gap-[1cqw] select-none">
      {/* Main Conveyor Track */}
      <div className="flex-1 min-w-0 h-full flex flex-col justify-center">
        {/* Guide rail */}
        <div className="h-[2.2cqh] w-full bg-gradient-to-b from-slate-200 via-white to-slate-300 border-y border-slate-400 rounded-full flex items-center justify-around px-[2cqw] z-10">
          {[...Array(14)].map((_, i) => (
            <div key={i} className="w-[0.7cqw] h-[0.7cqw] rounded-full bg-slate-500" />
          ))}
        </div>

        {/* Dark rubber belt with GPU moving cleats + draggable bottles */}
        <div
          ref={trackRef}
          className="relative h-[22cqh] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 border-x-2 border-slate-600 overflow-hidden shadow-inner"
        >
          <motion.div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.22) 20px, rgba(255,255,255,0.22) 24px)',
            }}
            animate={moving ? { backgroundPositionX: ['0px', '24px'] } : {}}
            transition={{ repeat: Infinity, duration: beltDuration, ease: 'linear' }}
          />

          {initialPositions.map((_, idx) => {
            const st = stages[idx];
            const fillLevel = st === 1 ? 0 : st === 2 ? 65 : st === 3 ? 95 : 100;
            const capped = st >= 4;
            const labelled = st >= 3;
            const isFilling = st === 2;
            const isDragging = draggedIdx === idx;

            return (
              <div
                key={idx}
                ref={el => {
                  bottleElRefs.current[idx] = el;
                }}
                onPointerDown={e => handleBottlePointerDown(idx, e)}
                onPointerMove={e => handleBottlePointerMove(idx, e)}
                onPointerUp={e => handleBottlePointerUp(idx, e)}
                onPointerCancel={e => handleBottlePointerUp(idx, e)}
                style={{ willChange: 'transform', touchAction: 'none' }}
                className="absolute bottom-[1.2cqh] left-0 flex flex-col items-center cursor-grab active:cursor-grabbing z-20 px-1"
              >
                <div className="w-[4cqw] h-[1.2cqh] rounded-full bg-white/95 border border-slate-300 -mb-[0.6cqh]" />
                <ApexBottle
                  fillLevel={fillLevel}
                  capped={capped}
                  labelled={labelled}
                  flavor={flavor}
                  capColor={capColor}
                  bottleMold={bottleMold}
                  fizzLevel={fizzLevel}
                  labelStyle={labelStyle}
                  glow={moving && isFilling}
                  isDragging={isDragging}
                />
              </div>
            );
          })}
        </div>

        {/* Lower hazard rail */}
        <div
          className="h-[2.4cqh] w-full rounded-b-lg border-b-2 border-slate-500"
          style={{
            background: 'repeating-linear-gradient(45deg, #F59E0B, #F59E0B 8px, #1E1E2E 8px, #1E1E2E 16px)',
          }}
        />
      </div>

      {/* Star Delivery Platform ⭐ & Lavender Recycle Can ♻️ */}
      <div className="flex-shrink-0 flex items-center gap-[0.8cqw] z-20">
        <div className="w-[6cqw] h-[12cqh] min-w-[44px] min-h-[44px] rounded-xl bg-gradient-to-b from-sky-300 to-cyan-500 border-2 border-sky-200 shadow-lg flex items-center justify-center">
          <span className="text-xl drop-shadow">⭐</span>
        </div>

        <div className="w-[5.2cqw] h-[15cqh] min-w-[40px] min-h-[48px] rounded-xl bg-gradient-to-b from-purple-300 via-purple-400 to-indigo-500 border-2 border-purple-600 shadow-md flex flex-col items-center justify-center">
          <span className="text-sm font-black text-white">♻️</span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. MAIN HERO FACTORY WORLD (100% FULL 2.168:1 STAGE, ZERO SCROLL)
// ==========================================
export const FactoryWorld: React.FC<FactoryWorldProps> = ({
  state,
  onSelectMachine,
  onQuickReorder,
  onSetSpeed,
}) => {
  const { machines, inventory, production, status, speed } = state;
  const isRunning = status === 'RUNNING';
  const hasActiveLines = production.activeMachinesCount > 0;
  const hasMaterials = inventory.rawMaterials.quantity > 0;
  const isProducing = isRunning && hasActiveLines && hasMaterials;

  const [flavor, setFlavor] = useState<FlavorType>('ruby');
  const [capColor, setCapColor] = useState<CapType>('red');
  const [bottleMold, setBottleMold] = useState<MoldType>('contour');
  const [fizzLevel, setFizzLevel] = useState<FizzType>('sparkling');
  const [labelStyle, setLabelStyle] = useState<LabelType>('classic');
  const [turboBoost, setTurboBoost] = useState(false);
  const [manualJog, setManualJog] = useState(false);
  const [nudgeSignal, setNudgeSignal] = useState<{ id: number; delta: number } | null>(null);
  const [canvasNotice, setCanvasNotice] = useState<string | null>(null);

  // 2-Finger Pinch-to-Zoom & 1-Finger Pan on the Arena
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef(1);
  const panStartRef = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);

  const jogTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const noticeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showNotice = (msg: string) => {
    setCanvasNotice(msg);
    if (noticeTimeoutRef.current) clearTimeout(noticeTimeoutRef.current);
    noticeTimeoutRef.current = setTimeout(() => setCanvasNotice(null), 2000);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDistRef.current = Math.hypot(dx, dy);
      pinchStartZoomRef.current = zoom;
    } else if (e.touches.length === 1 && zoom > 1.05) {
      panStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        startX: pan.x,
        startY: pan.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const nextZoom = Math.max(1, Math.min(1.85, pinchStartZoomRef.current * (dist / pinchStartDistRef.current)));
      setZoom(nextZoom);
      if (nextZoom <= 1.02) setPan({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && panStartRef.current && zoom > 1.05) {
      const dx = e.touches[0].clientX - panStartRef.current.x;
      const dy = e.touches[0].clientY - panStartRef.current.y;
      setPan({
        x: Math.max(-140, Math.min(140, panStartRef.current.startX + dx)),
        y: Math.max(-70, Math.min(70, panStartRef.current.startY + dy)),
      });
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
    panStartRef.current = null;
  };

  const cycleMold = () => {
    const order: MoldType[] = ['contour', 'sleek', 'vintage'];
    const next = order[(order.indexOf(bottleMold) + 1) % order.length];
    setBottleMold(next);
    showNotice(`Mold: ${next}`);
  };

  const cycleFlavor = () => {
    const order: FlavorType[] = ['ruby', 'citrus', 'blue'];
    const names = { ruby: 'Ruby Berry', citrus: 'Citrus Fizz', blue: 'Blue Splash' };
    const next = order[(order.indexOf(flavor) + 1) % order.length];
    setFlavor(next);
    showNotice(`Syrup: ${names[next]}`);
  };

  const cycleFizz = () => {
    const order: FizzType[] = ['still', 'sparkling', 'nitro'];
    const names = { still: 'Still Juice 🧃', sparkling: 'Sparkling 🫧', nitro: 'Nitro Fizz ✨' };
    const next = order[(order.indexOf(fizzLevel) + 1) % order.length];
    setFizzLevel(next);
    showNotice(`Fizz: ${names[next]}`);
  };

  const cycleCap = () => {
    const order: CapType[] = ['red', 'gold', 'blue'];
    const next = order[(order.indexOf(capColor) + 1) % order.length];
    setCapColor(next);
    showNotice(`Crown Cap: ${next}`);
  };

  const cycleLabel = () => {
    const order: LabelType[] = ['classic', 'gold', 'fruit', 'organic'];
    const names = { classic: 'Classic 🏷️', gold: 'Gold Foil 🥇', fruit: 'Fruit 🍓', organic: 'Organic 🍀' };
    const next = order[(order.indexOf(labelStyle) + 1) % order.length];
    setLabelStyle(next);
    showNotice(`Label: ${names[next]}`);
  };

  const handlePedalJog = (forward: boolean) => {
    setNudgeSignal({ id: Date.now() + Math.random(), delta: forward ? 8 : -8 });
    if (forward) {
      setManualJog(true);
      if (jogTimeoutRef.current) clearTimeout(jogTimeoutRef.current);
      jogTimeoutRef.current = setTimeout(() => setManualJog(false), 1100);
    }
  };

  const handleToggleTurbo = () => {
    const nextTurbo = !turboBoost;
    setTurboBoost(nextTurbo);
    if (onSetSpeed) onSetSpeed(nextTurbo ? 5 : 1);
    showNotice(nextTurbo ? '⚡ Turbo 5x ON' : '⚡ Normal 1x Speed');
  };

  const handleReorder = () => {
    if (!onQuickReorder) return;
    const res = onQuickReorder();
    if (res && !res.success) showNotice(res.error || res.message || 'Need $4,000 Cash');
    else showNotice('🧂 +2,000 Syrup Added');
  };

  const rawPercentage = Math.min(100, Math.round((inventory.rawMaterials.quantity / 8000) * 100));
  const isConveyorMoving = isProducing || manualJog;
  const effectiveBeltSpeed = (speed || 1) * (turboBoost ? 2.2 : 1);

  const flavorThemes = {
    ruby: {
      fruit: 'from-rose-400 via-rose-500 to-rose-700 border-rose-300/60',
      liquid: 'from-rose-500 via-rose-600 to-rose-500',
      foam: 'bg-rose-300',
      stream: 'from-rose-500 via-rose-600 to-rose-700',
      hex: '#E11D48',
      pill: 'bg-rose-500 text-white border-rose-700',
    },
    citrus: {
      fruit: 'from-yellow-300 via-amber-400 to-amber-600 border-yellow-200/60',
      liquid: 'from-amber-400 via-amber-500 to-amber-400',
      foam: 'bg-yellow-200',
      stream: 'from-yellow-400 via-amber-500 to-amber-600',
      hex: '#F59E0B',
      pill: 'bg-amber-500 text-slate-950 border-amber-700',
    },
    blue: {
      fruit: 'from-sky-300 via-cyan-500 to-blue-700 border-sky-200/60',
      liquid: 'from-sky-400 via-cyan-500 to-sky-500',
      foam: 'bg-sky-200',
      stream: 'from-sky-400 via-cyan-500 to-blue-600',
      hex: '#0284C7',
      pill: 'bg-cyan-500 text-slate-950 border-cyan-700',
    },
  }[flavor];

  return (
    <div
      className="relative w-full h-full bg-gradient-to-b from-sky-50 via-slate-50 to-slate-100 overflow-hidden select-none flex flex-col justify-between"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Floating Canvas Feedback & Pinch Reset Pill */}
      {canvasNotice && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-full bg-slate-900/90 text-white text-xs font-black shadow-lg pointer-events-none whitespace-nowrap">
          {canvasNotice}
        </div>
      )}

      {zoom > 1.05 && (
        <button
          onClick={() => {
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
          className="absolute top-2 right-16 z-30 min-h-[44px] px-3 rounded-2xl bg-slate-900/85 text-white text-xs font-black flex items-center gap-1.5 shadow-lg border border-white/25"
        >
          <ZoomOut className="w-4 h-4" />
          <span>{zoom.toFixed(1)}x Reset</span>
        </button>
      )}

      {/* Transformable Pinch-to-Zoom Factory Floor (Clear of top-left HUD & right edge strip) */}
      <div
        className="flex-1 relative flex flex-col justify-between px-[2.5cqw] pr-[8.5cqw] pt-[12cqh] pb-[1cqh] origin-center"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transition: pinchStartDistRef.current ? 'none' : 'transform 160ms ease-out',
        }}
      >
        {/* Overhead Steel Pipes */}
        <FactoryConnectedPipes flowing={isProducing} flavorColor={flavorThemes.hex} />

        {/* MACHINERY STATION ROW (~34cqh) */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-[2cqw] h-[34cqh]">
          {/* 1. RAW MATERIAL HOPPER */}
          <div className="col-span-3 flex flex-col items-center">
            <div className="relative w-[13cqw] h-[23cqh] rounded-2xl bg-white/95 border-2 border-slate-400 shadow-md p-1.5 flex flex-col items-center justify-end overflow-hidden">
              <div className="absolute -top-1 w-[6cqw] h-[2.5cqh] bg-slate-300 border border-slate-400 rounded-b-lg" />
              <div className="absolute inset-x-1 bottom-[5cqh] top-[3cqh] flex flex-wrap items-end justify-center gap-1">
                {[...Array(Math.min(6, Math.max(2, Math.ceil(rawPercentage / 16))))].map((_, i) => (
                  <div
                    key={i}
                    className={`w-[2.4cqw] h-[2.4cqw] rounded-full bg-gradient-to-br ${flavorThemes.fruit} border shadow-sm`}
                  />
                ))}
              </div>
              <span className="relative z-10 bg-slate-900 text-white px-2 py-0.5 rounded-md text-xs font-mono font-black">
                {inventory.rawMaterials.quantity.toLocaleString()}
              </span>
            </div>
          </div>

          {/* 2. JUICE MIXING RESERVOIR & POURING NOZZLE */}
          <div className="col-span-6 flex flex-col items-center">
            <button
              onClick={() => machines[0] && onSelectMachine(machines[0].id)}
              className="relative w-[30cqw] h-[20cqh] rounded-2xl bg-slate-100 border-2 border-slate-400 shadow-md overflow-hidden flex flex-col justify-end p-1.5 text-left"
              aria-label="Inspect Bottling Mixer Machine"
            >
              {/* Spinning Impellers */}
              <div className="absolute inset-x-[4cqw] top-[2cqh] flex justify-around items-center z-10 opacity-80">
                <motion.div
                  className="w-[4cqw] h-[4cqw] rounded-full border-2 border-slate-500 flex items-center justify-center bg-slate-200"
                  animate={isProducing ? { rotate: 360 } : {}}
                  transition={{ repeat: Infinity, duration: turboBoost ? 0.45 : 1.0, ease: 'linear' }}
                >
                  <div className="w-[3cqw] h-[0.6cqh] bg-slate-600 rounded" />
                </motion.div>
                <motion.div
                  className="w-[4cqw] h-[4cqw] rounded-full border-2 border-slate-500 flex items-center justify-center bg-slate-200"
                  animate={isProducing ? { rotate: -360 } : {}}
                  transition={{ repeat: Infinity, duration: turboBoost ? 0.45 : 1.0, ease: 'linear' }}
                >
                  <div className="w-[3cqw] h-[0.6cqh] bg-slate-600 rounded" />
                </motion.div>
              </div>

              <div
                className={`w-full rounded-xl bg-gradient-to-r ${flavorThemes.liquid} relative overflow-hidden transition-all duration-300`}
                style={{ height: `${Math.max(35, rawPercentage * 0.72)}%` }}
              >
                <div
                  className={`absolute top-0 inset-x-0 ${
                    fizzLevel === 'nitro' ? 'h-2 bg-white/85' : `h-1 ${flavorThemes.foam} opacity-75`
                  }`}
                />
              </div>

              <span className="absolute bottom-1.5 right-2 z-20 px-1.5 py-0.5 rounded bg-slate-900/80 text-white text-xs font-black">
                {fizzLevel === 'still' ? 'Still' : fizzLevel === 'nitro' ? 'Nitro ✨' : 'Fizz 🫧'}
              </span>
            </button>

            {/* Dispenser Nozzle + Stream */}
            <div className="flex flex-col items-center">
              <div className="w-[3cqw] h-[2.5cqh] bg-slate-500 rounded-b-md" />
              {isProducing ? (
                <div className={`w-[1.2cqw] h-[5cqh] bg-gradient-to-b ${flavorThemes.stream} rounded-full animate-pulse`} />
              ) : (
                <div className="h-[5cqh]" />
              )}
            </div>
          </div>

          {/* 3. PACKAGED BEVERAGE CRATES */}
          <div className="col-span-3 flex flex-col items-center justify-end">
            <BeverageCrate
              flavor={flavor}
              capColor={capColor}
              fizzLevel={fizzLevel}
              labelStyle={labelStyle}
            />
            <span className="mt-1 px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-black shadow-sm">
              {inventory.finishedGoods.quantity.toLocaleString()} b.
            </span>
          </div>
        </div>

        {/* 4. 60FPS GPU BOTTLING CONVEYOR BELT (~30cqh) */}
        <div className="relative z-20">
          <BottlingConveyor
            moving={isConveyorMoving}
            speed={effectiveBeltSpeed}
            flavor={flavor}
            capColor={capColor}
            bottleMold={bottleMold}
            fizzLevel={fizzLevel}
            labelStyle={labelStyle}
            nudgeSignal={nudgeSignal}
            onBottleDropAction={showNotice}
          />
        </div>
      </div>

      {/* 5. BOTTOM ONE-THUMB COUNTER CONTROLS + FLOOR PEDAL (All buttons >= 44x44px, >=12px text) */}
      <div className="relative z-20 mx-[2cqw] mr-[8cqw] mb-[1.5cqh] bg-gradient-to-b from-sky-200 to-cyan-300 border-2 border-sky-400 rounded-2xl px-2 py-1.5 shadow-lg flex items-center justify-between gap-1.5 flex-shrink-0">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <button
            onClick={cycleMold}
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-white/95 border border-sky-400 text-slate-900 font-black text-xs flex items-center justify-center gap-1 active:scale-95 flex-shrink-0"
            aria-label="Cycle Bottle Mold"
          >
            <span>🍶</span>
            <span className="capitalize">{bottleMold}</span>
          </button>

          <button
            onClick={cycleFlavor}
            className={`min-w-[44px] min-h-[44px] px-2.5 rounded-xl border font-black text-xs flex items-center justify-center gap-1 active:scale-95 flex-shrink-0 ${flavorThemes.pill}`}
            aria-label="Cycle Syrup Flavor"
          >
            <span>{flavor === 'ruby' ? '🍓' : flavor === 'citrus' ? '🍋' : '🫐'}</span>
            <span className="capitalize">{flavor}</span>
          </button>

          <button
            onClick={cycleFizz}
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-amber-50 border border-amber-400 text-slate-900 font-black text-xs flex items-center justify-center gap-1 active:scale-95 flex-shrink-0"
            aria-label="Cycle Fizz Level"
          >
            <span>{fizzLevel === 'still' ? '🧃' : fizzLevel === 'nitro' ? '✨' : '🫧'}</span>
            <span className="capitalize">{fizzLevel}</span>
          </button>

          <button
            onClick={cycleCap}
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-white/95 border border-sky-400 text-slate-900 font-black text-xs flex items-center justify-center gap-1.5 active:scale-95 flex-shrink-0"
            aria-label="Cycle Crown Cap Color"
          >
            <span
              className={`w-3.5 h-3.5 rounded-full border ${
                capColor === 'red' ? 'bg-rose-600 border-rose-900' : capColor === 'gold' ? 'bg-amber-400 border-amber-700' : 'bg-blue-600 border-blue-900'
              }`}
            />
            <span>Cap</span>
          </button>

          <button
            onClick={cycleLabel}
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-amber-50 border border-amber-400 text-slate-900 font-black text-xs flex items-center justify-center gap-1 active:scale-95 flex-shrink-0"
            aria-label="Cycle Brand Label"
          >
            <span>{labelStyle === 'classic' ? '🏷️' : labelStyle === 'gold' ? '🥇' : labelStyle === 'fruit' ? '🍓' : '🍀'}</span>
            <span className="capitalize">{labelStyle}</span>
          </button>

          <button
            onClick={handleToggleTurbo}
            className={`min-w-[44px] min-h-[44px] px-2.5 rounded-xl border font-black text-xs flex items-center justify-center gap-1 active:scale-95 flex-shrink-0 ${
              turboBoost
                ? 'bg-orange-500 border-orange-700 text-white shadow'
                : 'bg-emerald-600 border-emerald-800 text-white'
            }`}
            aria-label="Toggle Turbo 5x Speed"
          >
            <span>⚡</span>
            <span>{turboBoost ? '5x' : 'Boost'}</span>
          </button>

          {onQuickReorder && (
            <button
              onClick={handleReorder}
              className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-indigo-600 border border-indigo-800 text-white font-black text-xs flex items-center justify-center gap-1 active:scale-95 flex-shrink-0"
              aria-label="Reorder 2000 Raw Ingredients"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>2k</span>
            </button>
          )}
        </div>

        {/* Floor Foot Pedal (Left / Right >=44x44px) */}
        <div className="flex items-center gap-1.5 flex-shrink-0 pl-1 border-l-2 border-sky-400/70">
          <button
            onClick={() => handlePedalJog(false)}
            aria-label="Jog Conveyor Left"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-b from-lime-400 to-emerald-600 border-2 border-emerald-800 text-white font-black text-sm shadow active:scale-90 flex items-center justify-center"
          >
            ⬅
          </button>
          <button
            onClick={() => handlePedalJog(true)}
            aria-label="Jog Conveyor Right"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-b from-lime-400 to-emerald-600 border-2 border-emerald-800 text-white font-black text-sm shadow active:scale-90 flex items-center justify-center"
          >
            ➡
          </button>
        </div>
      </div>
    </div>
  );
};
