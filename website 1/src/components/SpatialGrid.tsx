import { useEffect, useRef } from 'react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

interface GridNode {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const GRID_SPACING = 34;
const REPEL_RADIUS = 150;
const CONNECTION_RADIUS = 125;

export function SpatialGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefersReducedMotion } = useMotionPreferences();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: GridNode[] = [];
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;
      const offsetX = (width - (cols - 1) * GRID_SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * GRID_SPACING) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * GRID_SPACING;
          const y = offsetY + r * GRID_SPACING;
          nodes.push({ originX: x, originY: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(17, 17, 17, 0.22)';
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillRect(n.originX - 1, n.originY - 1, 2, 2);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        const spotlight = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          10,
          pointer.x,
          pointer.y,
          REPEL_RADIUS * 1.35
        );
        spotlight.addColorStop(0, 'rgba(204, 255, 0, 0.42)');
        spotlight.addColorStop(0.5, 'rgba(56, 189, 248, 0.16)');
        spotlight.addColorStop(1, 'rgba(247, 245, 238, 0)');
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);
      }

      const activeNodes: { node: GridNode; intensity: number }[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let intensity = 0;

        if (pointer.active) {
          const dx = n.originX - pointer.x;
          const dy = n.originY - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < REPEL_RADIUS && dist > 0.001) {
            const force = (1 - dist / REPEL_RADIUS) * 24;
            const targetX = n.originX + (dx / dist) * force;
            const targetY = n.originY + (dy / dist) * force;
            n.vx += (targetX - n.x) * 0.18;
            n.vy += (targetY - n.y) * 0.18;
            intensity = 1 - dist / REPEL_RADIUS;
          } else {
            n.vx += (n.originX - n.x) * 0.12;
            n.vy += (n.originY - n.y) * 0.12;
          }
        } else {
          n.vx += (n.originX - n.x) * 0.12;
          n.vy += (n.originY - n.y) * 0.12;
        }

        n.vx *= 0.74;
        n.vy *= 0.74;
        n.x += n.vx;
        n.y += n.vy;

        if (intensity > 0.05) {
          activeNodes.push({ node: n, intensity });
        }
      }

      // Draw crisp ink vector-space connecting lines near pointer
      if (pointer.active && activeNodes.length > 0) {
        ctx.lineWidth = 1.25;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          const distToPointer = Math.hypot(a.node.x - pointer.x, a.node.y - pointer.y);

          if (distToPointer < CONNECTION_RADIUS) {
            const alpha = (1 - distToPointer / CONNECTION_RADIUS) * 0.45;
            ctx.strokeStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.node.x, a.node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }

          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            const pairDist = Math.hypot(a.node.x - b.node.x, a.node.y - b.node.y);
            if (pairDist < GRID_SPACING * 1.6) {
              const alpha = Math.min(a.intensity, b.intensity) * 0.42;
              ctx.strokeStyle = `rgba(2, 132, 199, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.node.x, a.node.y);
              ctx.lineTo(b.node.x, b.node.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw architectural dot-matrix nodes in high-contrast ink + accent pop
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let intensity = 0;
        if (pointer.active) {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist < REPEL_RADIUS) {
            intensity = 1 - dist / REPEL_RADIUS;
          }
        }

        if (intensity > 0.1) {
          const size = 2.4 + intensity * 3;
          ctx.fillStyle = intensity > 0.45 ? '#111111' : '#FF5C35';
          ctx.fillRect(n.x - size * 0.5, n.y - size * 0.5, size, size);
        } else {
          ctx.fillStyle = 'rgba(17, 17, 17, 0.22)';
          ctx.fillRect(n.x - 1, n.y - 1, 2, 2);
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left - REPEL_RADIUS &&
        e.clientX <= rect.right + REPEL_RADIUS &&
        e.clientY >= rect.top - REPEL_RADIUS &&
        e.clientY <= rect.bottom + REPEL_RADIUS;

      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    buildGrid();

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      if (prefersReducedMotion) {
        drawStatic();
      }
    });
    resizeObserver.observe(canvas);

    if (prefersReducedMotion) {
      drawStatic();
      return () => {
        resizeObserver.disconnect();
      };
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
