"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string | number;
  durationMs?: number;
  className?: string;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  useCommas: boolean;
  padLength: number;
  isAnimatable: boolean;
}

function parseMetric(raw: string | number): ParsedMetric {
  const str = String(raw).trim();
  const match = str.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);

  if (!match) {
    return {
      prefix: "",
      target: 0,
      suffix: str,
      useCommas: false,
      padLength: 0,
      isAnimatable: false,
    };
  }

  const [, prefix, numText, suffix] = match;
  const cleanNum = numText.replace(/,/g, "");
  const target = parseInt(cleanNum, 10);

  if (Number.isNaN(target)) {
    return {
      prefix: "",
      target: 0,
      suffix: str,
      useCommas: false,
      padLength: 0,
      isAnimatable: false,
    };
  }

  const hasLeadingZero = cleanNum.length > 1 && cleanNum.startsWith("0");

  return {
    prefix,
    target,
    suffix,
    useCommas: numText.includes(","),
    padLength: hasLeadingZero ? cleanNum.length : 0,
    isAnimatable: true,
  };
}

function formatMetric(current: number, parsed: ParsedMetric): string {
  const rounded = Math.round(current);
  let numStr = String(rounded);

  if (parsed.padLength > 0) {
    numStr = numStr.padStart(parsed.padLength, "0");
  } else if (parsed.useCommas) {
    numStr = rounded.toLocaleString("en-US");
  }

  return `${parsed.prefix}${numStr}${parsed.suffix}`;
}

export default function AnimatedCounter({
  value,
  durationMs = 1300,
  className = "",
}: AnimatedCounterProps) {
  const parsed = useMemo(() => parseMetric(value), [value]);
  const [display, setDisplay] = useState<string>(() => String(value));
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplay(String(value));
    hasAnimatedRef.current = false;
  }, [value]);

  useEffect(() => {
    const node = elementRef.current;
    if (!node || !parsed.isAnimatable || hasAnimatedRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplay(formatMetric(parsed.target, parsed));
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = parsed.target * eased;

        setDisplay(formatMetric(currentValue, parsed));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(formatMetric(parsed.target, parsed));
        }
      };

      setDisplay(formatMetric(0, parsed));
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [parsed, durationMs]);

  return (
    <span ref={elementRef} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
