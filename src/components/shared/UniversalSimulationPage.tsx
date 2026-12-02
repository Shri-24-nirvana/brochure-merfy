'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Table2,
  BarChart3,
  BookOpen,
  HelpCircle,
  X,
  Plus,
  Minus,
  Check,
  AlertTriangle,
  Award,
  Wrench,
  Power,
  LayoutDashboard,
  Sparkles,
  Hand,
  ZoomIn,
  MoveHorizontal,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { useSimulationStore } from '@/application/simulation-session/simulation-store';
import { FactoryWorld } from '@/world/manufacturing/FactoryWorld';
import { DomainSimulationWorld } from '@/world/domain/DomainSimulationWorld';
import { MachineInspectionModal } from '@/components/inspection/MachineInspectionModal';
import { getScenarioById } from '@/scenarios/registry';

interface UniversalSimulationPageProps {
  scenarioId: string;
}

type DrawerTab = 'controls' | 'data' | 'graph' | 'theory' | 'help';

export default function UniversalSimulationPage({ scenarioId }: UniversalSimulationPageProps) {
  const router = useRouter();
  const scenario = getScenarioById(scenarioId);

  const {
    state,
    initSimulation,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    setSpeed,
    dispatchCommand,
    selectedMachineId,
    setSelectedMachineId,
    activeToast,
    dismissToast,
    restartSimulation,
  } = useSimulationStore();

  const [activeDrawer, setActiveDrawer] = useState<DrawerTab | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [batchQuantity, setBatchQuantity] = useState(2000);
  const [drawerFeedback, setDrawerFeedback] = useState<{ text: string; isError: boolean } | null>(null);

  // Touch swipe-to-close tracking for the slide-in drawer
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!state || state.scenarioId !== scenarioId) {
      initSimulation(scenarioId);
    }
  }, [scenarioId]);

  const chartData = useMemo(() => {
    if (!state?.snapshots || state.snapshots.length === 0) return [];
    return state.snapshots.slice(-24).map(s => ({
      name: `D${s.day}`,
      cash: Math.round(s.cash),
      profit: Math.round(s.profit),
    }));
  }, [state?.snapshots]);

  if (!state) {
    return (
      <div className="sim-viewport-outer">
        <div className="sim-stage-2168 flex flex-col items-center justify-center bg-slate-900 text-white space-y-3">
          <div className="w-11 h-11 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-bold text-indigo-200">Loading {scenario?.name || scenarioId}…</p>
        </div>
      </div>
    );
  }

  const isRunning = state.status === 'RUNNING';
  const isPaused = state.status === 'PAUSED';
  const isCompleted = state.status === 'COMPLETED';
  const isFailed = state.status === 'FAILED';
  const isTerminated = isCompleted || isFailed;

  const selectedMachine = state.machines.find(m => m.id === selectedMachineId) || null;
  const pendingOrders = state.orders.filter(o => o.status === 'PENDING');
  const activeOrders = state.orders.filter(o => o.status === 'IN_PRODUCTION');
  const fulfilledOrders = state.orders.filter(o => o.status === 'FULFILLED');

  const triggerCommand = (cmd: Parameters<typeof dispatchCommand>[0]) => {
    const res = dispatchCommand(cmd);
    setDrawerFeedback({
      text: res.message || res.error || 'Action executed',
      isError: !res.success,
    });
    setTimeout(() => setDrawerFeedback(null), 3500);
    return res;
  };

  const handleTogglePlayPause = () => {
    if (isTerminated) {
      router.push('/simulation/results');
      return;
    }
    if (isRunning) pauseSimulation();
    else if (isPaused) resumeSimulation();
    else startSimulation();
  };

  const handleSelectMachine = (machineId: string) => {
    setSelectedMachineId(machineId);
    setIsInspectorOpen(true);
  };

  const toggleDrawer = (tab: DrawerTab) => {
    setActiveDrawer(prev => (prev === tab ? null : tab));
  };

  const handleDrawerPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleDrawerPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    // Rightward swipe > 48px closes drawer without blocking vertical scroll
    if (dx > 48 && dx > Math.abs(dy) * 1.25) {
      swipeStartRef.current = null;
      setActiveDrawer(null);
    }
  };

  const handleDrawerPointerUp = () => {
    swipeStartRef.current = null;
  };

  const drawerTabs: Array<{ id: DrawerTab; label: string; icon: React.FC<{ className?: string }>; badge?: number }> = [
    { id: 'controls', label: 'Controls', icon: Sliders, badge: pendingOrders.length },
    { id: 'data', label: 'Data', icon: Table2 },
    { id: 'graph', label: 'Graph', icon: BarChart3 },
    { id: 'theory', label: 'Theory', icon: BookOpen },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  const cfg = scenario?.config;
  const orderCost = batchQuantity * (state.inventory.rawMaterials.unitCost || 2);

  return (
    <div className="sim-viewport-outer">
      {/* Locked 2.168:1 (16.26cm x 7.50cm) Landscape Stage */}
      <div className="sim-stage-2168" role="main" aria-label={`${state.scenarioName} Interactive Simulation`}>
        {/* HERO SIMULATION CANVAS (100% Full Stage Edge-to-Edge) */}
        <div className="absolute inset-0 w-full h-full">
          {scenario?.domain === 'Manufacturing' ? (
            <FactoryWorld
              state={state}
              onSelectMachine={handleSelectMachine}
              selectedMachineId={selectedMachineId}
              onQuickReorder={() => triggerCommand({ type: 'ORDER_RAW_MATERIALS', quantity: 2000 })}
              onToggleSimulation={handleTogglePlayPause}
              onSetSpeed={setSpeed}
            />
          ) : (
            <DomainSimulationWorld
              domain={scenario?.domain || 'Retail'}
              state={state}
              onSelectMachine={handleSelectMachine}
              selectedMachineId={selectedMachineId}
              onQuickAction={() => triggerCommand({ type: 'ORDER_RAW_MATERIALS', quantity: 2000 })}
            />
          )}
        </div>

        {/* MINIMAL ON-CANVAS ESSENTIALS (Top-Left Floating Controls + 2 Live Readouts) */}
        <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={handleTogglePlayPause}
            aria-label={isTerminated ? 'View Results' : isRunning ? 'Pause Simulation' : 'Start Simulation'}
            className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center shadow-lg border transition-transform active:scale-95 ${
              isTerminated
                ? 'bg-emerald-500 border-emerald-300 text-white'
                : isRunning
                ? 'bg-amber-500 border-amber-300 text-slate-950'
                : 'bg-emerald-500 border-emerald-300 text-white'
            }`}
          >
            {isTerminated ? (
              <Award className="w-5 h-5" />
            ) : isRunning ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={() => setShowResetConfirm(true)}
            aria-label="Reset Simulation"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl bg-slate-900/75 hover:bg-slate-900 text-white backdrop-blur-md border border-white/25 shadow-lg flex items-center justify-center transition-transform active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Compact 2-Metric Live Readout Pill (>= 12px high-contrast) */}
          <div className="min-h-[44px] px-3 py-1 rounded-2xl bg-slate-900/80 text-white backdrop-blur-md border border-white/20 shadow-lg flex items-center gap-3">
            <div className="flex flex-col leading-tight">
              <span className="text-[12px] font-black font-mono text-emerald-400">
                ${Math.round(state.business.cash).toLocaleString()}
              </span>
              <span className="text-[12px] font-bold text-slate-300">Cash</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex flex-col leading-tight">
              <span className="text-[12px] font-black font-mono text-sky-300">
                D{state.currentDay}/{state.objectives.maxDays} · {state.production.currentHourlyRate}/h
              </span>
              <span className="text-[12px] font-bold text-slate-300">
                {state.inventory.finishedGoods.quantity.toLocaleString()} ready
              </span>
            </div>
          </div>
        </div>

        {/* TOAST ALERT (Non-intrusive bottom-left pill) */}
        <AnimatePresence>
          {activeToast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="absolute top-16 left-2 z-20 max-w-[46%] bg-slate-900/90 text-white border border-white/20 rounded-2xl p-2.5 shadow-xl flex items-center gap-2 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-black truncate">{activeToast.title}</div>
                <div className="text-xs text-slate-300 truncate">{activeToast.description}</div>
              </div>
              <button
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DIMMED BACKDROP WHEN A DRAWER IS OPEN (Tap dimmed canvas to close; simulation keeps running) */}
        <AnimatePresence>
          {activeDrawer && (
            <motion.button
              type="button"
              aria-label="Close drawer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setActiveDrawer(null)}
              className="absolute inset-0 right-[45%] z-20 bg-slate-950/25 cursor-pointer"
            />
          )}
        </AnimatePresence>

        {/* SLIDE-IN OVERLAY DRAWER (Covers at most 45% width, 220ms ease-out, swipe right or tap outside to close) */}
        <AnimatePresence>
          {activeDrawer && (
            <motion.aside
              key={activeDrawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.36, 1] }}
              onPointerDown={handleDrawerPointerDown}
              onPointerMove={handleDrawerPointerMove}
              onPointerUp={handleDrawerPointerUp}
              aria-label={`${activeDrawer} drawer`}
              className="absolute top-0 right-0 bottom-0 w-[45%] max-w-[48%] z-30 bg-white/95 backdrop-blur-lg border-l-2 border-slate-200 shadow-2xl flex flex-col pr-14 overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="px-3 py-2 border-b border-slate-200 flex items-center justify-between flex-shrink-0 bg-slate-50/90">
                <div className="flex items-center space-x-2 min-w-0">
                  <span className="text-xs font-black uppercase tracking-wider text-indigo-700 truncate">
                    {activeDrawer === 'controls' && 'Controls & Parameters'}
                    {activeDrawer === 'data' && 'Observations & Data'}
                    {activeDrawer === 'graph' && 'Analytics Graph'}
                    {activeDrawer === 'theory' && 'Scenario Theory'}
                    {activeDrawer === 'help' && 'Touch Guide & Nav'}
                  </span>
                </div>
                <button
                  onClick={() => setActiveDrawer(null)}
                  aria-label="Close drawer"
                  className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Internal Feedback */}
              {drawerFeedback && (
                <div
                  className={`px-3 py-2 text-xs font-bold border-b flex-shrink-0 ${
                    drawerFeedback.isError ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {drawerFeedback.text}
                </div>
              )}

              {/* Scrollable Body Inside Drawer Only */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-3 text-slate-800">
                {/* 1. CONTROLS & PARAMETERS DRAWER */}
                {activeDrawer === 'controls' && (
                  <>
                    {/* Speed Thumb Stepper & Slider */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-700">Simulation Speed</span>
                        <span className="text-xs font-mono font-black text-indigo-700">{state.speed}x</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSpeed(Math.max(1, state.speed - 1))}
                          disabled={isTerminated || state.speed <= 1}
                          aria-label="Decrease speed"
                          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-white border border-slate-300 flex items-center justify-center font-black text-slate-800 disabled:opacity-40"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          step={1}
                          value={state.speed}
                          onChange={e => setSpeed(Number(e.target.value))}
                          aria-label="Simulation speed slider"
                          className="thumb-slider flex-1"
                        />
                        <button
                          onClick={() => setSpeed(Math.min(5, state.speed + 1))}
                          disabled={isTerminated || state.speed >= 5}
                          aria-label="Increase speed"
                          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-white border border-slate-300 flex items-center justify-center font-black text-slate-800 disabled:opacity-40"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Raw Material Order Stepper & Slider */}
                    <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-800">Supply Reorder Batch</span>
                        <span className="text-xs font-mono font-black text-orange-700">
                          {batchQuantity.toLocaleString()} un. (${orderCost.toLocaleString()})
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setBatchQuantity(q => Math.max(1000, q - 1000))}
                          aria-label="Decrease batch size"
                          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-white border border-orange-300 flex items-center justify-center font-black text-slate-800"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          type="range"
                          min={1000}
                          max={6000}
                          step={1000}
                          value={batchQuantity}
                          onChange={e => setBatchQuantity(Number(e.target.value))}
                          aria-label="Supply order quantity slider"
                          className="thumb-slider flex-1"
                        />
                        <button
                          onClick={() => setBatchQuantity(q => Math.min(6000, q + 1000))}
                          aria-label="Increase batch size"
                          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-white border border-orange-300 flex items-center justify-center font-black text-slate-800"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => triggerCommand({ type: 'ORDER_RAW_MATERIALS', quantity: batchQuantity })}
                        disabled={isTerminated || state.business.cash < orderCost}
                        className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs shadow-md disabled:opacity-40"
                      >
                        Order +{batchQuantity.toLocaleString()} Units (${orderCost.toLocaleString()})
                      </button>
                    </div>

                    {/* Pending Customer Orders */}
                    {pendingOrders.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-black text-amber-700 flex items-center space-x-1.5">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Pending Orders ({pendingOrders.length})</span>
                        </div>
                        {pendingOrders.map(order => (
                          <div key={order.id} className="bg-amber-50 border border-amber-200 rounded-2xl p-3 space-y-2">
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <div className="text-xs font-black text-slate-900">{order.customer}</div>
                                <div className="text-xs font-mono text-slate-600">
                                  {order.quantity.toLocaleString()} b. · Due D{order.deadlineDay}
                                </div>
                              </div>
                              <span className="text-xs font-mono font-black text-emerald-700">
                                ${(order.quantity * order.pricePerUnit).toLocaleString()}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => triggerCommand({ type: 'ACCEPT_ORDER', orderId: order.id })}
                                className="min-h-[44px] rounded-xl bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1 shadow-sm"
                              >
                                <Check className="w-4 h-4" />
                                <span>Accept</span>
                              </button>
                              <button
                                onClick={() => triggerCommand({ type: 'REJECT_ORDER', orderId: order.id })}
                                className="min-h-[44px] rounded-xl bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1"
                              >
                                <X className="w-4 h-4" />
                                <span>Decline</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Equipment Expansion & Line Controls */}
                    <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-800">Bottling Lines</span>
                        <span className="text-xs font-mono font-bold text-indigo-700">{state.machines.length}/5</span>
                      </div>

                      <button
                        onClick={() => triggerCommand({ type: 'PURCHASE_MACHINE' })}
                        disabled={isTerminated || state.business.cash < 20000 || state.machines.length >= 5}
                        className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-40"
                      >
                        <Wrench className="w-4 h-4" />
                        <span>
                          {state.machines.length >= 5 ? 'Max 5 Lines' : 'Add Line ($20,000 · +200/d)'}
                        </span>
                      </button>

                      <div className="space-y-1.5">
                        {state.machines.map(m => (
                          <div key={m.id} className="bg-white border border-indigo-100 rounded-xl p-2 flex items-center justify-between gap-2">
                            <button
                              onClick={() => handleSelectMachine(m.id)}
                              className="min-h-[44px] flex-1 text-left px-1"
                            >
                              <div className="text-xs font-black text-slate-900">{m.name}</div>
                              <div className="text-xs font-mono text-slate-600">
                                {m.productionCapacity}/d · {Math.round(m.efficiency * 100)}%
                              </div>
                            </button>
                            <button
                              onClick={() => triggerCommand({ type: 'TOGGLE_MACHINE_OPERATION', machineId: m.id, operating: !m.operating })}
                              aria-label={`Toggle ${m.name}`}
                              className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center border ${
                                m.operating ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-slate-100 border-slate-300 text-slate-500'
                              }`}
                            >
                              <Power className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* 2. OBSERVATIONS & DATA TABLE DRAWER */}
                {activeDrawer === 'data' && (
                  <>
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-800">
                        Production Telemetry Table
                      </div>
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-600 font-bold">
                            <th className="py-2 px-2">Metric</th>
                            <th className="py-2 px-2 text-right">Value</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-mono">
                          <tr>
                            <td className="py-2 px-2 font-sans text-slate-700 font-semibold">Daily Capacity</td>
                            <td className="py-2 px-2 text-right font-black text-indigo-700">{state.production.currentDailyCapacity} b/d</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-sans text-slate-700 font-semibold">Hourly Output</td>
                            <td className="py-2 px-2 text-right font-black text-emerald-700">{state.production.currentHourlyRate} b/h</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-sans text-slate-700 font-semibold">Utilization</td>
                            <td className="py-2 px-2 text-right font-black text-amber-700">{state.production.utilizationRate}%</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-sans text-slate-700 font-semibold">Raw Stock</td>
                            <td className="py-2 px-2 text-right font-black text-slate-900">{state.inventory.rawMaterials.quantity.toLocaleString()} un.</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-sans text-slate-700 font-semibold">Finished Stock</td>
                            <td className="py-2 px-2 text-right font-black text-emerald-700">{state.inventory.finishedGoods.quantity.toLocaleString()} b.</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-sans text-slate-700 font-semibold">Orders Fulfilled</td>
                            <td className="py-2 px-2 text-right font-black text-indigo-700">{fulfilledOrders.length} / {state.orders.length}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-black text-slate-800">Active Contracts ({activeOrders.length})</div>
                      {activeOrders.length === 0 ? (
                        <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
                          No active contracts. Accept orders in Controls.
                        </div>
                      ) : (
                        activeOrders.map(o => (
                          <div key={o.id} className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-2.5 text-xs space-y-1">
                            <div className="flex justify-between font-bold text-slate-900">
                              <span>{o.customer}</span>
                              <span>Due D{o.deadlineDay}</span>
                            </div>
                            <div className="text-xs font-mono text-indigo-700">
                              {state.inventory.finishedGoods.quantity.toLocaleString()} / {o.quantity.toLocaleString()} bottles
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-black text-slate-800">Recent Events ({state.events.length})</div>
                      {[...state.events].reverse().slice(0, 8).map(ev => (
                        <div key={ev.id} className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs">
                          <div className="flex justify-between font-bold text-indigo-700">
                            <span>{ev.type.replace(/_/g, ' ')}</span>
                            <span className="font-mono text-slate-500">D{ev.day}</span>
                          </div>
                          <div className="text-slate-700">{ev.description}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* 3. GRAPH & ANALYTICS DRAWER */}
                {activeDrawer === 'graph' && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5">
                        <div className="text-xs font-bold text-slate-600">Revenue</div>
                        <div className="text-sm font-black font-mono text-emerald-700">${Math.round(state.business.revenue).toLocaleString()}</div>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-2.5">
                        <div className="text-xs font-bold text-slate-600">Expenses</div>
                        <div className="text-sm font-black font-mono text-amber-700">${Math.round(state.business.expenses).toLocaleString()}</div>
                      </div>
                      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-2.5">
                        <div className="text-xs font-bold text-slate-600">Net Profit</div>
                        <div className={`text-sm font-black font-mono ${state.business.profit >= 0 ? 'text-indigo-700' : 'text-red-600'}`}>
                          ${Math.round(state.business.profit).toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-2.5">
                        <div className="text-xs font-bold text-slate-600">Produced</div>
                        <div className="text-sm font-black font-mono text-purple-700">{state.production.totalUnitsProduced.toLocaleString()}</div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-3 space-y-2">
                      <div className="text-xs font-black text-slate-800">Cash Trajectory ($)</div>
                      <div className="h-36 w-full">
                        {chartData.length > 1 ? (
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                              <defs>
                                <linearGradient id="drawerCashGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} />
                              <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                              <Area type="monotone" dataKey="cash" stroke="#6366F1" strokeWidth={2} fill="url(#drawerCashGrad)" name="Cash ($)" />
                            </AreaChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="h-full flex items-center justify-center text-xs font-semibold text-slate-500">
                            Press Play to plot cash flow…
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* 4. THEORY & SCENARIO RULES DRAWER */}
                {activeDrawer === 'theory' && (
                  <>
                    <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3 space-y-1.5">
                      <div className="text-xs font-black text-indigo-800">{scenario?.name} · {scenario?.role}</div>
                      <p className="text-xs text-slate-700 leading-relaxed">{cfg?.overview || scenario?.description}</p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-3 space-y-2">
                      <div className="text-xs font-black text-slate-800">Key Economic Model</div>
                      <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                        <li>Variable bottling cost: <strong className="text-slate-900">$1.50 / bottle</strong></li>
                        <li>Raw material cost: <strong className="text-slate-900">$2.00 / unit</strong></li>
                        <li>Fixed overhead: <strong className="text-slate-900">$200/day + $50/line</strong></li>
                        <li>CapEx machine expansion: <strong className="text-slate-900">$20,000 (+200 b/d)</strong></li>
                        <li>Solvency limit: <strong className="text-red-700">Cash &gt; -$10,000</strong></li>
                      </ul>
                    </div>

                    {cfg?.strategicPaths && (
                      <div className="space-y-2">
                        <div className="text-xs font-black text-slate-800">Strategic Paths</div>
                        {cfg.strategicPaths.map((p, idx) => (
                          <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs">
                            <div className="font-black text-indigo-700">{p.name}</div>
                            <div className="text-slate-700 mt-0.5">{p.description}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* 5. HELP & GESTURES DRAWER */}
                {activeDrawer === 'help' && (
                  <>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2.5 text-xs">
                      <div className="font-black text-slate-900">Mobile Touch Controls</div>
                      <div className="flex items-start gap-2.5">
                        <Hand className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                        <span><strong>Drag Bottles:</strong> Grab any bottle on the belt to inspect, fill, cap, or drop into the ♻️ Recycle bin or ⭐ Star dock.</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <ZoomIn className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                        <span><strong>Pinch to Zoom:</strong> Use two fingers on the plant arena to zoom in cleanly and inspect machinery.</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <MoveHorizontal className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <span><strong>Swipe to Close:</strong> Swipe any open drawer right, tap the dimmed backdrop, or tap its edge icon again.</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Link
                        href="/simulation/results"
                        className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Award className="w-4 h-4" />
                        <span>View Assessment Scorecard</span>
                      </Link>
                      <Link
                        href="/dashboard"
                        className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Exit to Problem Set</span>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* SLIM SEMI-TRANSPARENT RIGHT-EDGE ICON STRIP (~8mm / 44px touch buttons) */}
        <nav
          aria-label="Simulation drawers"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-1.5 p-1 rounded-2xl bg-slate-900/55 backdrop-blur-md border border-white/25 shadow-xl max-h-[calc(100%-16px)] overflow-y-auto scrollbar-none"
        >
          {drawerTabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeDrawer === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => toggleDrawer(tab.id)}
                aria-label={tab.label}
                aria-expanded={isActive}
                className={`relative w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center transition-all active:scale-95 ${
                  isActive
                    ? 'bg-indigo-500 text-white shadow-md ring-2 ring-white/70'
                    : 'text-white/90 hover:bg-white/15'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute -top-1 -left-1 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-400 text-slate-950 text-[12px] font-black flex items-center justify-center shadow">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* TERMINATION OVERLAY BANNER (Compact centered pill when simulation finishes/fails) */}
        {(isCompleted || isFailed) && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 bg-slate-900/95 text-white border border-white/25 rounded-2xl px-4 py-2 shadow-2xl flex items-center gap-3">
            <span className="text-xs font-black">
              {isCompleted ? `🎉 Complete — ${scenario?.name}` : '⚠ Cash threshold breached'}
            </span>
            <button
              onClick={() => router.push('/simulation/results')}
              className="min-h-[44px] px-4 rounded-xl bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5"
            >
              <Award className="w-4 h-4" />
              <span>Scorecard</span>
            </button>
          </div>
        )}

        {/* RESET CONFIRMATION MODAL (Inside stage) */}
        {showResetConfirm && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 max-w-xs w-full shadow-2xl text-center space-y-3">
              <h3 className="text-sm font-black text-slate-900">Reset Simulation?</h3>
              <p className="text-xs text-slate-600">
                Resets treasury cash, equipment, and order progress back to Day 1.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="min-h-[44px] rounded-xl text-xs font-bold text-slate-700 bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowResetConfirm(false);
                    restartSimulation();
                  }}
                  className="min-h-[44px] rounded-xl text-xs font-black text-white bg-red-500"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MACHINE INSPECTION MODAL */}
        {isInspectorOpen && selectedMachine && (
          <MachineInspectionModal
            machine={selectedMachine}
            onClose={() => setIsInspectorOpen(false)}
            onToggleOperation={(id, op) => dispatchCommand({ type: 'TOGGLE_MACHINE_OPERATION', machineId: id, operating: op })}
            onServiceMachine={id => dispatchCommand({ type: 'SERVICE_MACHINE', machineId: id })}
            availableCash={state.business.cash}
          />
        )}
      </div>
    </div>
  );
}
