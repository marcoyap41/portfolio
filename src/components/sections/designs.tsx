"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Minimize2,
  MoveVertical,
  Sparkles,
  ZoomIn,
} from "lucide-react";

import { DESIGNS, DesignWork } from "@/data/designs";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
} from "@/components/ui/responsive-dialog";
import SectionWrapper from "@/components/ui/section-wrapper";
import { SectionHeader } from "./section-header";

const PAN_SPEED = 140;

/**
 * Smoothly pans ultra-tall artworks (print banners, seamless 3-column IG grids)
 * inside a compact card viewport on hover/focus while respecting reduced motion.
 */
const TallPanViewport = ({
  work,
  isHovered,
}: {
  work: DesignWork;
  isHovered: boolean;
}) => {
  const { reducedMotion } = usePerfProfile();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scrollPx, setScrollPx] = useState(0);

  useEffect(() => {
    const compute = () => {
      const vp = viewportRef.current;
      if (!vp || !work.width) return;
      const renderedHeight = vp.clientWidth * (work.height / work.width);
      const overflow = Math.max(0, renderedHeight - vp.clientHeight);
      setScrollPx(overflow);
    };

    compute();
    window.addEventListener("resize", compute, { passive: true });
    return () => window.removeEventListener("resize", compute);
  }, [work.width, work.height]);

  const restPos = work.panDirection === "up" ? "50% 100%" : "50% 0%";
  const hoverPos = work.panDirection === "up" ? "50% 0%" : "50% 100%";
  const canAnimate = !reducedMotion && scrollPx > 24;
  const panDuration = Math.min(Math.max(scrollPx / PAN_SPEED, 1.4), 5.5);

  return (
    <div
      ref={viewportRef}
      className="relative h-72 sm:h-full sm:min-h-[320px] w-full overflow-hidden bg-secondary/40 dark:bg-zinc-900/70 border-b sm:border-b-0 sm:border-r border-border/50"
    >
      <span
        aria-hidden
        style={{
          background: `radial-gradient(circle at center, ${work.accentColor}, transparent 75%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-70"
      />

      <motion.div
        aria-label={work.title}
        role="img"
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${work.src}")`,
          backgroundSize: "100% auto",
          backgroundRepeat: "no-repeat",
          backgroundPosition: restPos,
        }}
        animate={{
          backgroundPosition: canAnimate && isHovered ? hoverPos : restPos,
        }}
        transition={
          canAnimate
            ? {
                duration: isHovered
                  ? panDuration
                  : Math.min(Math.max(panDuration * 0.35, 0.45), 0.9),
                ease: isHovered ? "linear" : [0.25, 1, 0.5, 1],
              }
            : { duration: 0 }
        }
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent" />

      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/95 backdrop-blur-md">
        {work.formatLabel}
      </span>

      {!reducedMotion && (
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-0">
          <MoveVertical className="h-3 w-3" />
          Hover to pan
        </span>
      )}
    </div>
  );
};

const PortraitDesignCard = ({
  work,
  index,
  onSelect,
}: {
  work: DesignWork;
  index: number;
  onSelect: (id: string) => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      className="flex"
    >
      <button
        type="button"
        onClick={() => onSelect(work.id)}
        className={cn(
          "group pointer-events-auto relative flex w-full flex-col overflow-hidden rounded-2xl text-left",
          "border border-border/60 bg-card/80 dark:bg-card/50 backdrop-blur-md",
          "shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        )}
      >
        {/* Studio-matted artwork stage: keeps 5:7 and 9:16 posters uncropped */}
        <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-secondary/40 dark:bg-zinc-900/70 p-4 sm:p-5">
          <span
            aria-hidden
            style={{
              background: `radial-gradient(circle at center, ${work.accentColor}, transparent 72%)`,
            }}
            className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
          />

          <Image
            src={work.src}
            alt={work.title}
            width={work.width}
            height={work.height}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
            className="relative z-10 max-h-full w-auto rounded-md object-contain shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/95 backdrop-blur-md">
            {work.formatLabel}
          </span>

          <span className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1.5 text-xs text-white/90 opacity-0 backdrop-blur-md transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
            Inspect
          </span>
        </div>

        {/* Description footer */}
        <div className="flex flex-1 flex-col justify-between border-t border-border/50 p-5">
          <div>
            <p className="truncate text-[11px] uppercase tracking-wider text-muted-foreground">
              {work.context}
            </p>
            <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-foreground md:text-lg">
              {work.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {work.shortDescription}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {work.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-[11px] font-normal text-muted-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </button>
    </motion.div>
  );
};

const TallFeatureDesignCard = ({
  work,
  index,
  onSelect,
}: {
  work: DesignWork;
  index: number;
  onSelect: (id: string) => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      className="flex"
    >
      <button
        type="button"
        onClick={() => onSelect(work.id)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className={cn(
          "group pointer-events-auto relative grid w-full grid-cols-1 overflow-hidden rounded-2xl text-left sm:grid-cols-[210px_1fr] md:grid-cols-[230px_1fr]",
          "border border-border/60 bg-card/80 dark:bg-card/50 backdrop-blur-md",
          "shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        )}
      >
        <TallPanViewport work={work} isHovered={isHovered} />

        <div className="flex flex-col justify-between p-5 md:p-6">
          <div>
            <span className="text-[11px] text-muted-foreground">
              {work.dimensions}
            </span>

            <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
              {work.context}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-foreground md:text-xl">
              {work.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {work.shortDescription}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-4">
            <div className="flex flex-wrap gap-1.5">
              {work.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-[11px] font-normal text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground/80 transition-colors group-hover:text-foreground">
              Inspect Full Canvas
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
};

const DesignSection = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"fit" | "scroll">("fit");

  const portraitWorks = DESIGNS.filter((item) => item.layout === "portrait");
  const tallWorks = DESIGNS.filter((item) => item.layout === "tall-feature");

  const activeWork =
    selectedIndex !== null ? DESIGNS[selectedIndex] ?? null : null;
  const isOpen = activeWork !== null;

  const openById = useCallback((id: string) => {
    const idx = DESIGNS.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const target = DESIGNS[idx];
    setSelectedIndex(idx);
    setViewMode(target.layout === "tall-feature" ? "scroll" : "fit");
  }, []);

  const stepSelection = useCallback(
    (dir: number) => {
      if (selectedIndex === null || DESIGNS.length === 0) return;
      const nextIdx = (selectedIndex + dir + DESIGNS.length) % DESIGNS.length;
      const nextWork = DESIGNS[nextIdx];
      setSelectedIndex(nextIdx);
      setViewMode(nextWork.layout === "tall-feature" ? "scroll" : "fit");
    },
    [selectedIndex]
  );

  useEffect(() => {
    if (!isOpen || DESIGNS.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") stepSelection(1);
      if (e.key === "ArrowLeft") stepSelection(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, stepSelection]);

  return (
    <SectionWrapper
      id="designs"
      className="max-w-7xl mx-auto py-24 md:py-32 px-4"
    >
      <SectionHeader
        id="designs"
        title="Design Works"
        desc="Selected graphic design — posters, social media visuals, and print banners."
        className="static mb-14 md:mb-16"
      />

      {/* Row 1: Studio-matted portrait posters */}
      {portraitWorks.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portraitWorks.map((work, index) => (
            <PortraitDesignCard
              key={work.id}
              work={work}
              index={index}
              onSelect={openById}
            />
          ))}
        </div>
      )}

      {/* Row 2: Tall-format exhibition & seamless social media canvases */}
      {tallWorks.length > 0 && (
        <div
          className={cn(
            "grid grid-cols-1 gap-6 lg:grid-cols-2",
            portraitWorks.length > 0 && "mt-6"
          )}
        >
          {tallWorks.map((work, index) => (
            <TallFeatureDesignCard
              key={work.id}
              work={work}
              index={index}
              onSelect={openById}
            />
          ))}
        </div>
      )}

      {/* High-resolution artwork & description inspector */}
      <ResponsiveDialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <ResponsiveDialogContent className="md:max-w-5xl md:h-[88vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
          {activeWork && (
            <>
              {/* Sticky modal header (pr-12 clears DialogContent's top-right X button) */}
              <div className="shrink-0 border-b border-border bg-background/85 px-5 py-4 backdrop-blur-sm md:px-7 md:py-4 md:pr-14">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <ResponsiveDialogTitle className="truncate font-display text-lg font-bold tracking-tight text-foreground md:text-xl">
                      {activeWork.title}
                    </ResponsiveDialogTitle>
                    <Badge
                      variant="outline"
                      className="hidden shrink-0 text-[10px] uppercase tracking-widest sm:inline-flex"
                    >
                      {activeWork.formatLabel}
                    </Badge>
                  </div>
                  <ResponsiveDialogDescription className="sr-only">
                    {activeWork.shortDescription}
                  </ResponsiveDialogDescription>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setViewMode((prev) => (prev === "fit" ? "scroll" : "fit"))
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {viewMode === "fit" ? (
                        <>
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>Full-Width Scroll</span>
                        </>
                      ) : (
                        <>
                          <Minimize2 className="h-3.5 w-3.5" />
                          <span>Fit Canvas</span>
                        </>
                      )}
                    </button>

                    {DESIGNS.length > 1 && (
                      <div className="flex items-center gap-1 rounded-full border border-border bg-secondary/30 px-1.5 py-1">
                        <button
                          type="button"
                          aria-label="Previous design"
                          onClick={() => stepSelection(-1)}
                          className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="px-1.5 text-[11px] text-muted-foreground">
                          {(selectedIndex ?? 0) + 1} / {DESIGNS.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Next design"
                          onClick={() => stepSelection(1)}
                          className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Split artwork + description body */}
              <div className="flex flex-col md:grid md:min-h-0 md:flex-1 md:grid-cols-[1.35fr_1fr] md:overflow-hidden">
                {/* Left artwork stage */}
                <div
                  data-lenis-prevent
                  className="relative max-h-[55vh] overflow-y-auto border-b border-border bg-secondary/30 p-4 dark:bg-zinc-950/70 md:h-full md:max-h-none md:border-b-0 md:border-r md:p-6"
                >
                  {activeWork.panDirection === "up" && (
                    <div className="mb-3 flex items-center gap-2 rounded-lg border border-border/60 bg-background/80 px-3 py-2 text-xs text-muted-foreground backdrop-blur-sm">
                      <Layers className="h-3.5 w-3.5 shrink-0 text-foreground" />
                      <span>
                        Tip: Designed bottom-to-top (&ldquo;START&rdquo; at base →
                        &ldquo;GAME OVER&rdquo; at apex) as a seamless 3-column
                        Instagram profile grid.
                      </span>
                    </div>
                  )}

                  <div
                    className={cn(
                      "flex min-h-full justify-center",
                      viewMode === "fit" ? "items-center" : "items-start"
                    )}
                  >
                    <Image
                      src={activeWork.src}
                      alt={activeWork.title}
                      width={activeWork.width}
                      height={activeWork.height}
                      unoptimized
                      onClick={() =>
                        setViewMode((prev) => (prev === "fit" ? "scroll" : "fit"))
                      }
                      className={cn(
                        "rounded-lg shadow-2xl transition-all duration-200",
                        viewMode === "fit"
                          ? "h-auto max-h-[48vh] w-auto cursor-zoom-in object-contain md:max-h-[72vh]"
                          : "h-auto w-full cursor-zoom-out"
                      )}
                    />
                  </div>
                </div>

                {/* Right editorial description panel */}
                <div
                  data-lenis-prevent
                  className="space-y-6 p-5 md:h-full md:overflow-y-auto md:p-7"
                >
                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-border/60 bg-secondary/20 p-4 text-xs sm:grid-cols-2 md:grid-cols-1">
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">
                        Context
                      </span>
                      <span className="mt-0.5 block font-medium text-foreground">
                        {activeWork.context}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">
                          Format
                        </span>
                        <span className="mt-0.5 block font-medium text-foreground">
                          {activeWork.formatLabel}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">
                          Resolution
                        </span>
                        <span className="mt-0.5 block font-medium text-foreground">
                          {activeWork.dimensions}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      About This Piece
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/90 md:text-base">
                      {activeWork.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      <Sparkles className="h-3.5 w-3.5" />
                      Design Notes
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {activeWork.highlights.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Tags
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeWork.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </SectionWrapper>
  );
};

export default DesignSection;
