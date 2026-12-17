/* Login screen visuals: particle field, cursor spotlight, rotating lines */
(() => {
  const L = document.getElementById('login'), c = document.getElementById('fx');
  if (!L || !c) return;
  const x = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, P = [], m = { x: -999, y: -999 };

  function size() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    P = Array.from({ length: Math.min(110, Math.floor(innerWidth / 11)) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .4
    }));
  }
  function tick() {
    if (document.body.classList.contains('in')) return requestAnimationFrame(tick);
    x.clearRect(0, 0, W, H);
    for (const p of P) {
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < 140) { p.vx += dx / d * .06; p.vy += dy / d * .06; }   // cursor pushes dots away
      p.vx *= .985; p.vy *= .985;
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      x.fillStyle = d < 160 ? '#c9b27c' : 'rgba(236,232,223,.55)';
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
    }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
      if (d < 110) { x.strokeStyle = `rgba(201,178,124,${.16 * (1 - d / 110)})`; x.beginPath(); x.moveTo(P[i].x, P[i].y); x.lineTo(P[j].x, P[j].y); x.stroke(); }
    }
    requestAnimationFrame(tick);
  }
  addEventListener('resize', size);
  addEventListener('pointermove', e => {
    m.x = e.clientX; m.y = e.clientY;
    L.style.setProperty('--mx', e.clientX + 'px'); L.style.setProperty('--my', e.clientY + 'px');
  });
  size(); if (!still) tick();

  const lines = ['Never miss twice.', 'Small steps, repeated, build a life.', 'Progress, not perfection.',
    'Show up on the hard days.', 'Your future self is already proud.', 'One tiny win. Then another.'];
  const s = document.getElementById('lsub'); let i = 0;
  setInterval(() => { s.classList.add('o'); setTimeout(() => { s.textContent = lines[++i % lines.length]; s.classList.remove('o'); }, 500); }, 3600);
})();
