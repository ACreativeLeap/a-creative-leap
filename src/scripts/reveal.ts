export function shouldAnimate({ reducedMotion, firstLoadDone, isHero }: {
  reducedMotion: boolean; firstLoadDone: boolean; isHero: boolean;
}) {
  return !reducedMotion && (!isHero || !firstLoadDone);
}

function init() {
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const queue: HTMLElement[] = [];
  let running = false;
  let observer: IntersectionObserver | undefined;
  const animations: Animation[] = [];

  async function play() {
    if (running) return;
    running = true;
    while (queue.length && !reducedMotion.matches) {
      const element = queue.shift()!;
      const brush = Array.from(element.querySelectorAll<SVGPathElement>('[data-brush]'));
      const paths = brush.length ? brush : Array.from(element.querySelectorAll<SVGPathElement>('[data-draw]'));
      if (!paths.length || !element.getBoundingClientRect().width) {
        element.classList.remove('paint-wait');
        continue;
      }
      if (brush.length) element.dataset.painted = '';
      root.classList.add('paint-playing');
      element.classList.add('paint-active');
      const firstPaint = brush.length && element.dataset.paint !== 'scroll';
      animations.push(...paths.map((path, i) => path.animate(
        [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
        { duration: firstPaint ? 420 : 520, delay: i * (firstPaint ? 95 : 150), easing: 'cubic-bezier(.23,.64,.32,1)', fill: 'both' }
      )));
      await Promise.allSettled(animations.map(animation => animation.finished));
      element.classList.remove('paint-active', 'paint-wait');
      for (const animation of animations.splice(0)) animation.cancel();
    }
    root.classList.remove('paint-playing');
    running = false;
  }

  if (reducedMotion.matches) return;
  const firstVisit = root.classList.contains('paint-ready');
  if (shouldAnimate({ reducedMotion: reducedMotion.matches, firstLoadDone: !firstVisit, isHero: true })) {
    const logo = document.querySelector<HTMLElement>('[data-paint="logo"]');
    const hero = document.querySelector<HTMLElement>('[data-paint="hero"]');
    for (const painted of [logo, hero]) {
      if (painted) {
        painted.classList.add('paint-wait');
        queue.push(painted);
      }
    }
    root.classList.remove('paint-ready');
    try { sessionStorage.setItem('acl-painted', '1'); } catch {}
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer?.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        queue.push(element);
      }
      void play();
    }, { threshold: .25 });
    for (const element of document.querySelectorAll('[data-paint="scroll"], [data-reveal]')) {
      const belowFold = element.getBoundingClientRect().top >= innerHeight;
      if (!belowFold) continue;
      if (element.hasAttribute('data-paint')) element.classList.add('paint-wait');
      observer.observe(element);
    }
  }
  void play();

  reducedMotion.addEventListener('change', ({ matches }) => {
    if (!matches) return;
    observer?.disconnect();
    queue.length = 0;
    for (const animation of animations) animation.cancel();
    for (const element of document.querySelectorAll('.paint-wait')) element.classList.remove('paint-wait');
  });
}

if (typeof document !== 'undefined') init();
