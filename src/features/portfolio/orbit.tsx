"use client";

import { useEffect, useId, useRef } from "react";

const TAU = Math.PI * 2;
const COUNT = 300;

// A trefoil centerline with circular rings perpendicular to its tangent.
function center(t: number) {
  const a = -79.25 * Math.PI / 180;
  return [
    87.4 * Math.cos(a - t) + 174 * Math.cos(a + 2 * t),
    87.4 * Math.sin(a - t) + 174 * Math.sin(a + 2 * t),
    89 * Math.sin(3 * t),
  ];
}

const samples = 2400;
const distances = [0];
for (let i = 1; i <= samples; i++) {
  const p = center((i - 1) * TAU / samples);
  const q = center(i * TAU / samples);
  distances.push(distances[i - 1] + Math.hypot(...q.map((v, j) => v - p[j])));
}

function ring(u: number) {
  const target = ((u % 1 + 1) % 1) * distances[samples];
  let low = 0;
  let high = samples;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (distances[mid] > target) high = mid;
    else low = mid;
  }
  const t = (low + (target - distances[low]) / (distances[high] - distances[low])) * TAU / samples;
  const [x, y, z] = center(t);
  const before = center(t - .0001);
  const tangent = center(t + .0001).map((v, i) => v - before[i]);
  const perspective = 1 / (1 - z * .00047);
  const radius = 73 * perspective;
  return {
    transform: `translate(${(363 + x * perspective).toFixed(2)} ${(354 + y * perspective).toFixed(2)}) rotate(${(Math.atan2(tangent[1], tangent[0]) * 180 / Math.PI).toFixed(2)})`,
    rx: (radius * Math.abs(tangent[2]) / Math.hypot(...tangent)).toFixed(2),
    ry: radius.toFixed(2),
    opacity: (.6 + .25 * z / 89).toFixed(3),
  };
}

const initialRings = Array.from({ length: COUNT }, (_, i) => ring(i / COUNT));

export function Orbit() {
  const id = useId();
  const maskId = `ring-mask-${id}`;
  const gradientId = `ring-gradient-${id}`;
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const rings = Array.from(svg.querySelectorAll<SVGEllipseElement>("[data-ring]"));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let frame = 0;
    let elapsed = 0;
    let previous = 0;
    let lastPaint = 0;

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || motion.matches) {
        previous = 0;
        return;
      }
      if (previous) elapsed += Math.min(now - previous, 100);
      previous = now;
      if (now - lastPaint >= 1000 / 30) {
        lastPaint = now;
        // Each ring travels along the fixed knot, through its inner openings.
        const phase = elapsed / 18000;
        rings.forEach((ellipse, i) => {
          const shape = ring(i / COUNT + phase);
          ellipse.setAttribute("transform", shape.transform);
          ellipse.setAttribute("rx", shape.rx);
          ellipse.setAttribute("ry", shape.ry);
          ellipse.setAttribute("stroke-opacity", shape.opacity);
        });
      }
      frame = requestAnimationFrame(draw);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      frame = 0;
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <svg ref={ref} className="orbit" viewBox="0 0 825 680" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={gradientId} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop stopColor="#b59aff" />
          <stop offset=".45" stopColor="#8270ff" />
          <stop offset=".75" stopColor="#628cff" />
          <stop offset="1" stopColor="#3bdef0" />
        </linearGradient>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="825" height="680">
          {initialRings.map((shape, i) => (
            <ellipse key={i} data-ring="" {...shape} stroke="white" strokeWidth="1.15"
              strokeOpacity={shape.opacity} opacity={undefined} />
          ))}
        </mask>
      </defs>
      <g stroke="currentColor">
        <circle cx="366" cy="350" r="339" opacity=".12" strokeDasharray="3 7" />
        <ellipse cx="363" cy="347" rx="405" ry="141" transform="rotate(-34 363 347)" opacity=".24" />
        <ellipse cx="368" cy="353" rx="380" ry="257" transform="rotate(34 368 353)" opacity=".15" />
        {[[66,144],[635,78],[690,521],[99,599]].map(([x,y]) => (
          <path key={x} d={`M${x-7} ${y}h14m-7 -7v14`} opacity=".6" />
        ))}
      </g>
      <rect className="orbit-spectrum" width="825" height="680" fill={`url(#${gradientId})`} mask={`url(#${maskId})`} />
      <g>
        <circle cx="26" cy="570" r="4.5" fill="var(--accent)" />
        <circle cx="643" cy="69" r="4.5" fill="var(--primary)" />
        <circle cx="102" cy="136" r="3" fill="var(--primary)" />
        <circle cx="692" cy="461" r="3.5" fill="var(--accent)" />
      </g>
    </svg>
  );
}
