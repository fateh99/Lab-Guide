// High-fidelity Procedural Textures for Laboratory Instrument rendering
import * as THREE from 'three';

export function createBrushedMetalCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#d5dfe6';
  ctx.fillRect(0, 0, 256, 256);

  // Fine brushed horizontal streaks (lightweight procedural pass)
  for (let i = 0; i < 650; i++) {
    const y = Math.random() * 256;
    const len = 18 + Math.random() * 48;
    const x = Math.random() * 256;
    const alpha = 0.04 + Math.random() * 0.08;
    ctx.strokeStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(160,180,195,${alpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }

  return canvas;
}

export function createScreenCanvas(title: string, subtitle: string, status: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark OLED background
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#05131d');
  grad.addColorStop(1, '#0a2333');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle grid
  ctx.strokeStyle = 'rgba(40, 184, 212, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Header Bar
  ctx.fillStyle = 'rgba(23, 107, 135, 0.4)';
  ctx.fillRect(0, 0, 512, 42);

  ctx.fillStyle = '#28b8d4';
  ctx.font = 'bold 20px "Courier New", monospace';
  ctx.fillText(title, 20, 28);

  ctx.fillStyle = '#64d2ff';
  ctx.font = '14px sans-serif';
  ctx.fillText(status, 390, 28);

  // Chromatogram Curve Preview
  ctx.strokeStyle = '#28b8d4';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 210);
  ctx.lineTo(120, 208);
  ctx.quadraticCurveTo(160, 205, 180, 80); // Peak 1
  ctx.quadraticCurveTo(190, 80, 210, 208);
  ctx.lineTo(260, 206);
  ctx.quadraticCurveTo(290, 200, 310, 110); // Peak 2
  ctx.quadraticCurveTo(325, 110, 345, 208);
  ctx.lineTo(470, 210);
  ctx.stroke();

  // Baseline glow
  ctx.strokeStyle = 'rgba(40, 184, 212, 0.3)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(30, 210);
  ctx.lineTo(480, 210);
  ctx.stroke();
  ctx.setLineDash([]);

  // Subtitle / Metrics
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(subtitle, 40, 75);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '13px "Courier New", monospace';
  ctx.fillText('FLOW: 1.000 mL/min   PRESS: 14.8 MPa', 40, 100);

  return canvas;
}

export function createAutosamplerScreenCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#071624';
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = 'rgba(40, 184, 212, 0.25)';
  ctx.fillRect(0, 0, 512, 38);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('AUTOSAMPLER - TRAY STATUS', 20, 26);

  // Draw 2 rows of sample vials dots
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 12; c++) {
      const cx = 50 + c * 35;
      const cy = 90 + r * 50;
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      if (c === 4 && r === 0) {
        ctx.fillStyle = '#22c55e'; // Current injected vial
      } else if (c < 4) {
        ctx.fillStyle = '#334155'; // Completed
      } else {
        ctx.fillStyle = '#0ea5e9'; // Pending
      }
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.stroke();
    }
  }

  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px monospace';
  ctx.fillText('VIAL: A-05 (10.0 µL) | INJ CYCLE: 45s', 45, 210);

  return canvas;
}
