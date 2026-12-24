(() => {
  const canvas = document.getElementById('sea-particle-background');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let animationFrame = 0;
  let lastTime = 0;
  let isDark = document.documentElement.getAttribute('theme') === 'dark';

  const random = (min, max) => Math.random() * (max - min) + min;

  const createParticle = (initial = false) => ({
    x: random(0, width),
    y: initial ? random(0, height) : random(-20, -height * 0.1),
    radius: random(1.1, 4.6),
    speed: random(0.12, 0.55),
    drift: random(-0.16, 0.16),
    alpha: random(0.28, 0.78),
    phase: random(0, Math.PI * 2),
    phaseSpeed: random(0.008, 0.025)
  });

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(60, Math.min(180, Math.floor((width * height) / 9000)));
    particles = Array.from({ length: count }, () => createParticle(true));

    window.cancelAnimationFrame(animationFrame);
    lastTime = 0;
    if (reduceMotionQuery.matches) {
      draw(performance.now());
    } else {
      animationFrame = window.requestAnimationFrame(draw);
    }
  };

  const draw = (now = 0) => {
    const delta = Math.min(32, now - lastTime || 16);
    lastTime = now;
    context.clearRect(0, 0, width, height);

    const rgb = isDark ? '147, 197, 253' : '37, 99, 235';
    const moving = !reduceMotionQuery.matches && !document.hidden;

    particles.forEach((particle) => {
      if (moving) {
        particle.y += particle.speed * delta / 16;
        particle.x += particle.drift * delta / 16;
        particle.phase += particle.phaseSpeed * delta / 16;

        if (particle.y > height + particle.radius * 2) {
          Object.assign(particle, createParticle(false));
        }
        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
      }

      const alpha = particle.alpha * (0.78 + Math.sin(particle.phase) * 0.22);
      context.globalAlpha = Math.max(0.16, alpha);
      context.fillStyle = `rgba(${rgb}, 1)`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();

      if (!reduceMotionQuery.matches && particle.radius > 2.2) {
        context.globalAlpha = Math.max(0.04, alpha * 0.28);
        context.strokeStyle = `rgba(${rgb}, 1)`;
        context.lineWidth = 0.8;
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(particle.x - particle.drift * 16, particle.y - particle.speed * 16);
        context.stroke();
      }
    });

    context.globalAlpha = 1;

    if (moving) {
      animationFrame = window.requestAnimationFrame(draw);
    }
  };

  const start = () => {
    window.cancelAnimationFrame(animationFrame);
    lastTime = 0;
    if (reduceMotionQuery.matches) {
      draw(performance.now());
      return;
    }
    animationFrame = window.requestAnimationFrame(draw);
  };

  const themeObserver = new MutationObserver(() => {
    isDark = document.documentElement.getAttribute('theme') === 'dark';
    if (reduceMotionQuery.matches || document.hidden) {
      draw(performance.now());
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['theme']
  });

  document.addEventListener('visibilitychange', start);
  window.addEventListener('resize', resize, { passive: true });
  if (reduceMotionQuery.addEventListener) {
    reduceMotionQuery.addEventListener('change', start);
  }

  resize();
  start();
})();
