(function initCinematicLights() {
  const canvas = document.getElementById('cinematic-lights');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const bokehs = [];
  const streaks = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function spawnBokeh() {
    if (bokehs.length > 60) return;
    bokehs.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 4 + 1,
      alpha: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.3 + 0.1,
      hue: Math.random() < 0.6 ? 190 : Math.random() < 0.8 ? 270 : 45
    });
  }

  function spawnStreak() {
    if (streaks.length > 8) return;
    streaks.push({
      x: Math.random() * w,
      y: Math.random() * h * 0.6,
      len: Math.random() * 120 + 60,
      angle: Math.random() * 0.4 - 0.2,
      alpha: 0,
      maxAlpha: Math.random() * 0.15 + 0.05,
      life: 0,
      maxLife: Math.random() * 120 + 80
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Cinematic gradient wash
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.35, 0, w * 0.5, h * 0.5, w * 0.7);
    grad.addColorStop(0, 'rgba(0, 100, 180, 0.06)');
    grad.addColorStop(0.5, 'rgba(100, 50, 200, 0.04)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Light streaks (lens flare style)
    streaks.forEach((s, i) => {
      s.life++;
      s.alpha = s.life < s.maxLife * 0.3
        ? (s.life / (s.maxLife * 0.3)) * s.maxAlpha
        : s.maxAlpha * (1 - (s.life - s.maxLife * 0.3) / (s.maxLife * 0.7));

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      const lg = ctx.createLinearGradient(-s.len, 0, s.len, 0);
      lg.addColorStop(0, 'rgba(0,229,255,0)');
      lg.addColorStop(0.5, `rgba(255,255,255,${s.alpha})`);
      lg.addColorStop(1, 'rgba(0,229,255,0)');
      ctx.strokeStyle = lg;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-s.len, 0);
      ctx.lineTo(s.len, 0);
      ctx.stroke();
      ctx.restore();

      if (s.life > s.maxLife) streaks.splice(i, 1);
    });

    // Bokeh glitter particles
    bokehs.forEach((b, i) => {
      b.y -= b.speed;
      b.alpha *= 0.998;

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${b.hue}, 90%, 70%, ${b.alpha})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = `hsla(${b.hue}, 100%, 60%, ${b.alpha})`;
      ctx.fill();
      ctx.shadowBlur = 0;

      if (b.y < -10 || b.alpha < 0.02) bokehs.splice(i, 1);
    });

    if (Math.random() < 0.4) spawnBokeh();
    if (Math.random() < 0.02) spawnStreak();

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();
