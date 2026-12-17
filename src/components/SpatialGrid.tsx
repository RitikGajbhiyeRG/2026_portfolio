import { useEffect, useRef } from 'react';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

const REPEL_RADIUS = 150;
const LINK_DISTANCE = 74;
const GRID_SPACING = 38;

export function SpatialGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isTouchDevice, prefersReducedMotion } = useMotionCapabilities();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: GridNode[] = [];
    let rafId = 0;
    let isVisible = true;

    const pointer = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;
      const offsetX = (width - (cols - 1) * GRID_SPACING) / 2;
      const offsetY = (height - (rows - 1) * GRID_SPACING) / 2;

      nodes = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const baseX = offsetX + col * GRID_SPACING;
          const baseY = offsetY + row * GRID_SPACING;
          nodes.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
            phase: (row * 0.35 + col * 0.25) % (Math.PI * 2),
          });
        }
      }
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        ctx.fillStyle = 'rgba(244, 244, 245, 0.14)';
        ctx.beginPath();
        ctx.arc(node.baseX, node.baseY, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (timeMs: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.0011;

      // Soft radial spotlight beneath pointer
      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          6,
          pointer.x,
          pointer.y,
          REPEL_RADIUS * 1.45,
        );
        glow.addColorStop(0, 'rgba(204, 255, 0, 0.12)');
        glow.addColorStop(0.45, 'rgba(56, 189, 248, 0.06)');
        glow.addColorStop(1, 'rgba(9, 9, 11, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, REPEL_RADIUS * 1.45, 0, Math.PI * 2);
        ctx.fill();
      }

      const activeNodes: Array<{ node: GridNode; intensity: number }> = [];

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (pointer.active) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < REPEL_RADIUS && dist > 0.01) {
            const norm = 1 - dist / REPEL_RADIUS;
            const push = norm * norm * 5.4;
            node.vx += (dx / dist) * push;
            node.vy += (dy / dist) * push;
          }
        }

        // Elastic return toward lattice home
        node.vx += (node.baseX - node.x) * 0.085;
        node.vy += (node.baseY - node.y) * 0.085;
        node.vx *= 0.8;
        node.vy *= 0.8;
        node.x += node.vx;
        node.y += node.vy;

        const distPointer = pointer.active
          ? Math.hypot(node.x - pointer.x, node.y - pointer.y)
          : Infinity;
        const intensity =
          distPointer < REPEL_RADIUS * 1.25
            ? Math.max(0, 1 - distPointer / (REPEL_RADIUS * 1.25))
            : 0;

        if (intensity > 0.14) {
          activeNodes.push({ node, intensity });
        }

        const ambientPulse = 0.09 + 0.04 * Math.sin(t + node.phase);
        const radius = 1.15 + intensity * 1.65;

        if (intensity > 0.02) {
          const isLime = intensity > 0.45;
          ctx.fillStyle = isLime
            ? `rgba(204, 255, 0, ${0.28 + intensity * 0.68})`
            : `rgba(56, 189, 248, ${0.22 + intensity * 0.55})`;
        } else {
          ctx.fillStyle = `rgba(244, 244, 245, ${ambientPulse})`;
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw faint synaptic connecting lines among illuminated nodes
      if (activeNodes.length > 1) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            const dist = Math.hypot(a.node.x - b.node.x, a.node.y - b.node.y);
            if (dist < LINK_DISTANCE) {
              const linkStrength = (1 - dist / LINK_DISTANCE) * Math.min(a.intensity, b.intensity);
              ctx.strokeStyle =
                linkStrength > 0.22
                  ? `rgba(204, 255, 0, ${linkStrength * 0.5})`
                  : `rgba(56, 189, 248, ${linkStrength * 0.42})`;
              ctx.beginPath();
              ctx.moveTo(a.node.x, a.node.y);
              ctx.lineTo(b.node.x, b.node.y);
              ctx.stroke();
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    buildGrid();

    if (prefersReducedMotion) {
      drawStaticFrame();
      const onResizeReduced = () => {
        buildGrid();
        drawStaticFrame();
      };
      window.addEventListener('resize', onResizeReduced);
      return () => {
        window.removeEventListener('resize', onResizeReduced);
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      if (isTouchDevice || e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (localX >= -80 && localX <= rect.width + 80 && localY >= -80 && localY <= rect.height + 80) {
        pointer.x = localX;
        pointer.y = localY;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && rafId === 0) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [isTouchDevice, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
