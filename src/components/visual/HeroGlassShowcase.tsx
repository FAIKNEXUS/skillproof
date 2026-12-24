import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { CheckCircle2, Clock, Code2, MessageSquare } from 'lucide-react';
import { StatusChip } from '@/components/ui/StatusChip';

const TREND_POINTS = [62, 68, 71, 79, 84, 89];

/**
 * Signature floating frosted-glass product preview stage for the SkillProof hero.
 * All figures are explicitly labeled as illustrative previews—never fabricated users or metrics.
 */
export function HeroGlassShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const panelATranslateX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const panelBTranslateX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const panelCTranslateY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const svgWidth = 220;
  const svgHeight = 56;
  const polylinePoints = TREND_POINTS.map((v, i) => {
    const x = (i / (TREND_POINTS.length - 1)) * svgWidth;
    const y = svgHeight - ((v - 50) / 45) * (svgHeight - 8) - 4;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[540px] lg:max-w-none pt-2 pb-4 sm:py-4"
      style={{ perspective: 1100 }}
    >
      <motion.div
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        className="relative flex flex-col gap-4 sm:gap-0 sm:min-h-[430px] justify-center"
      >
        {/* Panel A: Assessment overview */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReduced ? undefined : { x: panelATranslateX }}
          className="glass-panel relative z-20 rounded-2xl p-5 sm:w-[82%]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEEBFF] text-[#5B4BFF] shrink-0">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B7487]">
                  Panel A · Assessment Overview
                </p>
                <p className="text-sm font-semibold text-[#0E1525] truncate">
                  Token Bucket Rate Limiter
                </p>
              </div>
            </div>
            <StatusChip tone="iris">Illustrative</StatusChip>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#3A4458]">Task completion progress</span>
              <span className="font-mono font-medium text-[#0E1525] tabular-nums">3 / 4 specs</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F1EE]">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#5B4BFF] to-[#8FD3FF]" />
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#E6E2DC]/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7487]">
            <span className="font-mono text-[#3A4458]">Python · Intermediate</span>
            <StatusChip tone="caution">
              <Clock className="h-3 w-3" aria-hidden="true" />
              In evaluation
            </StatusChip>
          </div>
        </motion.div>

        {/* Panel B: Skill analytics */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReduced ? undefined : { x: panelBTranslateX }}
          className="glass-panel relative z-10 sm:self-end sm:-mt-5 rounded-2xl p-5 sm:w-[78%]"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#6B7487]">
                Panel B · Skill Analytics Preview
              </p>
              <p className="mt-0.5 font-display text-2xl font-bold text-[#0E1525] tabular-nums">
                89<span className="text-sm font-medium text-[#6B7487]"> / 100</span>
              </p>
            </div>
            <StatusChip tone="positive">Weighted rubric</StatusChip>
          </div>

          <div className="mt-3 flex items-end justify-between gap-4">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-14 overflow-visible"
              role="img"
              aria-label="Illustrative assessment progress sparkline"
            >
              <defs>
                <linearGradient id="spLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#B39DFF" />
                  <stop offset="55%" stopColor="#5B4BFF" />
                  <stop offset="100%" stopColor="#12A26B" />
                </linearGradient>
              </defs>
              <polyline
                fill="none"
                stroke="url(#spLineGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />
              {TREND_POINTS.map((v, i) => {
                const x = (i / (TREND_POINTS.length - 1)) * svgWidth;
                const y = svgHeight - ((v - 50) / 45) * (svgHeight - 8) - 4;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={i === TREND_POINTS.length - 1 ? 4 : 2.5}
                    fill={i === TREND_POINTS.length - 1 ? '#12A26B' : '#FFFFFF'}
                    stroke={i === TREND_POINTS.length - 1 ? '#FFFFFF' : '#5B4BFF'}
                    strokeWidth="1.75"
                  />
                );
              })}
            </svg>
          </div>

          <div className="mt-3 pt-3 border-t border-[#E6E2DC]/80 grid grid-cols-3 gap-2 text-xs tabular-nums">
            <div>
              <p className="text-[#6B7487]">Tests (50%)</p>
              <p className="font-mono font-semibold text-[#0E1525]">46/50</p>
            </div>
            <div>
              <p className="text-[#6B7487]">Review (20%)</p>
              <p className="font-mono font-semibold text-[#0E1525]">17/20</p>
            </div>
            <div>
              <p className="text-[#6B7487]">Interview (30%)</p>
              <p className="font-mono font-semibold text-[#0E1525]">26/30</p>
            </div>
          </div>
        </motion.div>

        {/* Panel C: Submission notification */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReduced ? undefined : { y: panelCTranslateY }}
          className="glass-panel relative z-30 sm:-mt-4 sm:ml-6 rounded-2xl p-4 sm:w-[76%]"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F6EE] text-[#12A26B] shrink-0 mt-0.5">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0E1525]">
                  Code submission received
                </p>
                <span className="font-mono text-[10px] text-[#6B7487]">Preview</span>
              </div>
              <p className="text-xs text-[#3A4458] leading-snug">
                Automated evaluation queued for sandbox run; 5-minute follow-up interview ready next.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#6B7487]">
                <span className="inline-flex items-center gap-1 text-[#12A26B] font-medium">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Checks staged
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#5B4BFF] font-medium">
                  <MessageSquare className="h-3 w-3" aria-hidden="true" />
                  Interview pending
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
