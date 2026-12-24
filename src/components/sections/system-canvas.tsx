"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  Braces,
  CodeXml,
  Database,
  Layers3,
  PanelsTopLeft,
  Rocket,
} from "lucide-react";
import { LogoGlyph } from "@/components/ui/logo";
import type { SystemCanvasCopy } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const NODES = [
  {
    id: "interface",
    icon: PanelsTopLeft,
    position: "left-[20%] top-[20%]",
    path: "M 132 52 H 146 C 160 52 174 64 174 78 V 112",
  },
  {
    id: "systems",
    icon: Braces,
    position: "left-[80%] top-[20%]",
    path: "M 288 52 H 274 C 260 52 246 64 246 78 V 112",
  },
  {
    id: "data",
    icon: Database,
    position: "left-[20%] top-[80%]",
    path: "M 132 208 H 146 C 160 208 174 196 174 182 V 148",
  },
  {
    id: "delivery",
    icon: Rocket,
    position: "left-[80%] top-[80%]",
    path: "M 288 208 H 274 C 260 208 246 196 246 182 V 148",
  },
] as const;

const SIGNAL_ORIGINS = [
  { x: 132, y: 52 },
  { x: 288, y: 52 },
  { x: 132, y: 208 },
  { x: 288, y: 208 },
] as const;

type TokenTone = "keyword" | "plain" | "property" | "punct" | "string";

const TOKEN_STYLES: Record<TokenTone, string> = {
  keyword: "text-[#60A5FA]",
  plain: "text-white",
  property: "text-[#E8EEF9]",
  punct: "text-white/35",
  string: "text-[#A5B4FC]",
};

const CODE_LINES: ReadonlyArray<ReadonlyArray<{ text: string; tone: TokenTone }>> = [
  [
    { text: "const ", tone: "keyword" },
    { text: "kava", tone: "plain" },
    { text: " = {", tone: "punct" },
  ],
  [
    { text: "  role", tone: "property" },
    { text: ": ", tone: "punct" },
    { text: '"Full-Stack Developer"', tone: "string" },
    { text: ",", tone: "punct" },
  ],
  [
    { text: "  focus", tone: "property" },
    { text: ": ", tone: "punct" },
    { text: "[\"interfaces\", \"systems\"]", tone: "string" },
    { text: ",", tone: "punct" },
  ],
  [
    { text: "  scope", tone: "property" },
    { text: ": ", tone: "punct" },
    { text: '"idea to production"', tone: "string" },
    { text: ",", tone: "punct" },
  ],
  [
    { text: "  ethos", tone: "property" },
    { text: ": ", tone: "punct" },
    { text: '"clarity at every layer"', tone: "string" },
    { text: ",", tone: "punct" },
  ],
  [{ text: "};", tone: "punct" }],
];

type SystemCanvasProps = {
  labels: SystemCanvasCopy;
};

/**
 * Interactive "system canvas": a glass console showing how KAVA thinks about
 * a product — four layers feeding one core. Tilts subtly toward the pointer.
 * Purely presentational; the same ideas are stated in text elsewhere.
 */
export function SystemCanvas({ labels }: SystemCanvasProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const rotateX = useSpring(0, { stiffness: 140, damping: 18, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 18, mass: 0.5 });
  const glowX = useMotionValue(64);
  const glowY = useMotionValue(22);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgba(59,130,246,0.22), transparent 68%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    glowX.set(x * 100);
    glowY.set(y * 100);
    rotateY.set((x - 0.5) * 9);
    rotateX.set((0.5 - y) * 7);
  };

  const resetPointer = () => {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(64);
    glowY.set(22);
  };

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <span
        aria-hidden="true"
        className="absolute -left-3 top-8 hidden font-mono text-lg font-light text-accent-bright/40 sm:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-5 right-5 hidden font-mono text-lg font-light text-accent-bright/40 sm:block"
      >
        +
      </span>

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[linear-gradient(180deg,#171C28_0%,#10141C_55%,#0C1017_100%)] p-2 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.03)_inset]">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px]"
            style={{ background: spotlight }}
          />

          <div className="relative overflow-hidden rounded-[22px] border border-white/[0.06] bg-[#0C1017]/80">
            {/* Console chrome */}
            <div className="flex h-11 items-center gap-3 border-b border-white/[0.06] px-4">
              <span aria-hidden="true" className="flex items-center gap-1.5">
                <span className="size-[7px] rounded-full bg-white/[0.12]" />
                <span className="size-[7px] rounded-full bg-white/[0.09]" />
                <span className="size-[7px] rounded-full bg-accent-bright/80 shadow-[0_0_10px_1px_rgba(96,165,250,0.5)]" />
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/[0.08]" />
              <span className="font-mono text-[10px] tracking-[0.08em] text-muted">
                kava.system
              </span>
            </div>

            {/* Blueprint */}
            <div className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
              <div className="mb-2.5 flex items-center justify-between gap-3 px-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-faint sm:text-[9.5px]">
                  {labels.systemMap}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:text-[9.5px]">
                  {labels.layersCore}
                </span>
              </div>

              <div
                className="relative aspect-[420/260] w-full overflow-hidden rounded-[18px] border border-white/[0.05] bg-[#080B11]"
                style={{ containerType: "inline-size" }}
              >
                <div aria-hidden="true" className="blueprint-dots absolute inset-0 opacity-60" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,rgba(37,99,235,0.14),transparent_72%)]"
                />

                {/* Crosshairs */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent"
                />

                {/* Core aura + orbit rings */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.34),transparent)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square w-[31%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent-bright/25 motion-safe:animate-[spin_44s_linear_infinite]"
                />

                {/* Connections */}
                <svg
                  viewBox="0 0 420 260"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] size-full"
                >
                  {SIGNAL_ORIGINS.map((origin) => (
                    <circle
                      key={`${origin.x}-${origin.y}`}
                      cx={origin.x}
                      cy={origin.y}
                      r="5"
                      fill="#60A5FA"
                      fillOpacity="0.14"
                    />
                  ))}
                  {SIGNAL_ORIGINS.map((origin) => (
                    <circle
                      key={`dot-${origin.x}-${origin.y}`}
                      cx={origin.x}
                      cy={origin.y}
                      r="2"
                      fill="#93C5FD"
                    />
                  ))}

                  {NODES.map((node) => (
                    <path
                      key={node.id}
                      d={node.path}
                      stroke="rgba(255,255,255,0.13)"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}

                  {!prefersReducedMotion &&
                    NODES.map((node, index) => (
                      <motion.path
                        key={`signal-${node.id}`}
                        d={node.path}
                        pathLength={1}
                        stroke="#93C5FD"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="0.085 0.915"
                        vectorEffect="non-scaling-stroke"
                        initial={{ strokeDashoffset: 0, opacity: 0 }}
                        animate={{ strokeDashoffset: [0, -1], opacity: [0, 1, 1, 0] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "linear",
                          delay: 0.25 + index * 0.7,
                          opacity: {
                            duration: 2.8,
                            repeat: Infinity,
                            times: [0, 0.12, 0.82, 1],
                            delay: 0.25 + index * 0.7,
                          },
                        }}
                      />
                    ))}
                </svg>

                {/* Satellite nodes */}
                {NODES.map((node, index) => {
                  const Icon = node.icon;

                  return (
                    <div
                      key={node.id}
                      className={cn(
                        "absolute z-10 -translate-x-1/2 -translate-y-1/2",
                        node.position,
                      )}
                    >
                      <motion.div
                        animate={
                          prefersReducedMotion ? undefined : { y: [0, -2.5, 0] }
                        }
                        transition={{
                          duration: 5.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.55,
                        }}
                        className="flex h-[10.48cqw] w-[22.86cqw] items-center justify-center gap-[clamp(3px,1.4cqw,8px)] rounded-[clamp(8px,2.4cqw,12px)] border border-white/[0.09] bg-[#131924]/95 px-[clamp(2px,1.2cqw,8px)] text-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-sm"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-[clamp(10px,3cqw,16px)] shrink-0 text-accent-bright"
                          strokeWidth={1.75}
                        />
                        <span className="whitespace-nowrap text-[clamp(8px,2.7cqw,12.5px)] font-medium leading-none tracking-[-0.01em]">
                          {labels.nodes[node.id]}
                        </span>
                      </motion.div>
                    </div>
                  );
                })}

                {/* Core */}
                <div className="absolute left-1/2 top-1/2 z-20 grid aspect-square w-[17.14cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[clamp(12px,4.2cqw,22px)] bg-[linear-gradient(145deg,#60A5FA_0%,#2563EB_46%,#1D4ED8_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_0_0_1px_rgba(255,255,255,0.18),0_20px_40px_-12px_rgba(37,99,235,0.9)]">
                  <LogoGlyph className="size-[58%] drop-shadow-[0_2px_6px_rgba(15,23,42,0.3)]" />
                </div>
              </div>
            </div>

            {/* Profile snippet */}
            <div className="border-t border-white/[0.06] bg-[#080B11]/80 px-4 py-4 sm:px-5 sm:py-[18px]">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                  <CodeXml
                    aria-hidden="true"
                    className="size-3.5 text-accent-bright"
                  />
                  profile.ts
                </span>
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-faint/80 min-[390px]:inline">
                  {labels.profileMeta}
                </span>
              </div>

              <pre className="overflow-hidden font-mono text-[9.5px] leading-[1.95] tracking-[-0.01em] text-[#D5DEED] sm:text-[11px]">
                <code aria-label={labels.codeLabel}>
                  {CODE_LINES.map((tokens, lineIndex) => (
                    <span key={lineIndex} className="block whitespace-pre">
                      <span
                        aria-hidden="true"
                        className="mr-3 inline-block w-3 select-none text-right text-white/20 sm:mr-4"
                      >
                        {lineIndex + 1}
                      </span>
                      {tokens.map((token, tokenIndex) => (
                        <span key={tokenIndex} className={TOKEN_STYLES[token.tone]}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating depth chip */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-5 right-4 z-30 hidden items-center gap-2.5 rounded-2xl border border-white/[0.1] bg-[#111621]/90 py-2.5 pl-2.5 pr-4 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:flex"
      >
        <span className="grid size-8 place-items-center rounded-[10px] bg-accent/15 text-accent-bright shadow-[inset_0_0_0_1px_rgba(96,165,250,0.18)]">
          <Layers3 aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </span>
        <span className="flex flex-col">
          <span className="text-[12.5px] font-medium leading-tight tracking-[-0.01em] text-ink">
            {labels.chipTitle}
          </span>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-faint">
            {labels.chipSubtitle}
          </span>
        </span>
      </motion.div>
    </div>
  );
}
