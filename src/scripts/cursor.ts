const pointer = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
const colors = ['130,27,96', '108,184,58', '60,85,124'];
const dabs: { x: number; y: number; time: number; color: string }[] = [];
let canvas: HTMLCanvasElement | undefined;
let context: CanvasRenderingContext2D | null = null;
let frame = 0;
let color = 0;

function resize() {
  if (!canvas) return;
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}

function draw(time: number) {
  frame = 0;
  if (!context || !canvas) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  while (dabs.length && time - dabs[0].time > 330) dabs.shift();
  if (document.documentElement.classList.contains('paint-playing')) dabs.length = 0;
  for (const dab of dabs) {
    const opacity = Math.max(0, 1 - (time - dab.time) / 330) * .21;
    context.beginPath();
    context.ellipse(dab.x, dab.y, 7, 2.5, -.6, 0, Math.PI * 2);
    context.fillStyle = `rgba(${dab.color},${opacity})`;
    context.fill();
  }
  if (dabs.length) frame = requestAnimationFrame(draw);
}

pointer.addEventListener('change', ({ matches }) => {
  if (matches) return;
  canvas?.remove();
  canvas = undefined;
  context = null;
  dabs.length = 0;
});
window.addEventListener('resize', resize);
window.addEventListener('pointermove', ({ pointerType, clientX, clientY }) => {
  if (!pointer.matches || pointerType !== 'mouse' || document.documentElement.classList.contains('paint-playing')) return;
  const previous = dabs.at(-1);
  if (previous && Math.hypot(clientX - previous.x, clientY - previous.y) < 8) return;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'cursor-trail';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    context = canvas.getContext('2d');
    resize();
  }
  if (dabs.length >= 12) dabs.shift();
  dabs.push({ x: clientX - 5, y: clientY + 6, time: performance.now(), color: colors[color++ % colors.length] });
  if (!frame) frame = requestAnimationFrame(draw);
}, { passive: true });
